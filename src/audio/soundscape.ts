/**
 * Zero-dependency horror soundscape on the Web Audio API. No audio files.
 *
 * Layers (all generated in code):
 *  - sub drone: low sine/triangle with an audible 110 Hz harmonic so small speakers can hear it
 *  - dissonant pad: detuned saws on a minor-second / tritone chord that slowly shifts
 *  - wind: filtered noise with a resonant howl and random gusts
 *  - stingers: metallic clang, door creak, ghostly sweep, rare violin-like screech
 *  - heartbeat: occasional bursts of low double thumps
 *
 * Gain staging: layer buses -> mix -> compressor -> master gain (the mute/close node) -> output.
 * Reverb is a convolver return into the mix. Muting ramps the master node smoothly, so it is
 * silent within ~0.2 s without a click.
 */

const MASTER_VOLUME = 1 // full scale; the compressor before it prevents clipping. Lower to taste.
const FADE_IN_S = 2
const MUTE_TIME_CONSTANT = 0.04

type CtxCtor = typeof AudioContext

function getCtor(): CtxCtor | undefined {
  if (typeof window === 'undefined') return undefined
  return window.AudioContext ?? (window as unknown as { webkitAudioContext?: CtxCtor }).webkitAudioContext
}

export const soundSupported = () => getCtor() !== undefined

const rand = (min: number, max: number) => min + Math.random() * (max - min)
const randInt = (min: number, max: number) => Math.floor(rand(min, max + 1))
const choice = <T,>(items: readonly T[]): T => items[Math.floor(Math.random() * items.length)]

interface PadVoice {
  oscs: OscillatorNode[]
  base: number
  semitones: number
}

export class Soundscape {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private fx: GainNode | null = null
  private send: GainNode | null = null
  private windGain: GainNode | null = null
  private howl: BiquadFilterNode | null = null
  private noiseBuffer: AudioBuffer | null = null
  private padVoices: PadVoice[] = []

  private timers = new Set<number>()
  private suspendTimer: number | undefined
  private running = false
  private visibilityBound = false

  get isRunning() {
    return this.running
  }

  /** Start or resume. Call from a user gesture. Resolves false if blocked or unsupported. */
  async start(): Promise<boolean> {
    try {
      if (!this.ctx) {
        const Ctor = getCtor()
        if (!Ctor) return false
        this.ctx = new Ctor()
        this.build(this.ctx)
      }
      const ctx = this.ctx
      window.clearTimeout(this.suspendTimer)
      await ctx.resume()
      if (ctx.state !== 'running' || !this.master) return false

      this.running = true
      this.bindVisibility()

      const t = ctx.currentTime
      const g = this.master.gain
      const v = g.value
      g.cancelScheduledValues(t)
      g.setValueAtTime(v, t)
      g.linearRampToValueAtTime(MASTER_VOLUME, t + FADE_IN_S)

      this.startLoops()
      return true
    } catch {
      this.running = false
      return false
    }
  }

  /** Mute everything immediately (smooth ~0.2 s ramp), stop all scheduling, then suspend audio. */
  stop() {
    this.running = false
    this.clearTimers()
    const ctx = this.ctx
    if (!ctx || !this.master) return
    try {
      const t = ctx.currentTime
      const g = this.master.gain
      const v = g.value
      g.cancelScheduledValues(t)
      g.setValueAtTime(v, t)
      g.setTargetAtTime(0, t, MUTE_TIME_CONSTANT)
      window.clearTimeout(this.suspendTimer)
      this.suspendTimer = window.setTimeout(() => {
        if (!this.running) void ctx.suspend().catch(() => undefined)
      }, 350)
    } catch {
      /* ignore */
    }
  }

  // ---------- scheduling ----------

  private clearTimers() {
    for (const id of this.timers) window.clearTimeout(id)
    this.timers.clear()
  }

  /** Repeat `fn` at random intervals while running. */
  private loop(fn: (ctx: AudioContext, t: number) => void, first: number, min: number, max: number) {
    const run = (delay: number) => {
      const id = window.setTimeout(() => {
        this.timers.delete(id)
        const ctx = this.ctx
        if (!this.running || !ctx) return
        try {
          fn(ctx, ctx.currentTime + 0.05)
        } catch {
          /* one failed sound must never stop the loop */
        }
        run(rand(min, max))
      }, delay)
      this.timers.add(id)
    }
    run(first)
  }

  private startLoops() {
    this.clearTimers()
    this.loop((c, t) => this.gust(c, t), 2000, 7500, 13000)
    this.loop((c, t) => this.stinger(c, t), 2500, 6000, 12000)
    this.loop((c, t) => this.heartbeat(c, t), 4000, 10000, 18000)
    this.loop(() => this.shiftPad(), 9000, 14000, 22000)
  }

  /** Pause while the tab is hidden, resume when it returns (only if it was playing). */
  private bindVisibility() {
    if (this.visibilityBound) return
    this.visibilityBound = true
    document.addEventListener('visibilitychange', () => {
      const ctx = this.ctx
      if (!ctx || !this.running) return
      if (document.hidden) void ctx.suspend().catch(() => undefined)
      else void ctx.resume().catch(() => undefined)
    })
  }

  // ---------- graph ----------

  private lfo(ctx: AudioContext, rate: number, depth: number, target: AudioParam) {
    const osc = ctx.createOscillator()
    osc.frequency.value = rate
    const amount = ctx.createGain()
    amount.gain.value = depth
    osc.connect(amount)
    amount.connect(target)
    osc.start()
  }

  private impulse(ctx: AudioContext, seconds: number, decay: number) {
    const length = Math.floor(ctx.sampleRate * seconds)
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate)
    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch)
      for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay)
    }
    return buffer
  }

  private build(ctx: AudioContext) {
    // Output chain: mix -> compressor -> master (mute node) -> speakers
    const master = ctx.createGain()
    master.gain.value = 0
    const comp = ctx.createDynamicsCompressor()
    comp.threshold.value = -20
    comp.knee.value = 18
    comp.ratio.value = 6
    comp.attack.value = 0.005
    comp.release.value = 0.25
    const mix = ctx.createGain()
    mix.gain.value = 1.5 // make-up gain ahead of the compressor
    mix.connect(comp)
    comp.connect(master)
    master.connect(ctx.destination)
    this.master = master

    const bus = (level: number) => {
      const g = ctx.createGain()
      g.gain.value = level
      g.connect(mix)
      return g
    }

    // Cave reverb
    const verb = ctx.createConvolver()
    verb.buffer = this.impulse(ctx, 2.8, 2.4)
    const send = ctx.createGain()
    const ret = ctx.createGain()
    ret.gain.value = 0.55
    send.connect(verb)
    verb.connect(ret)
    ret.connect(mix)
    this.send = send
    this.fx = bus(1)

    // 1) Sub drone, with a 110 Hz harmonic so laptop and phone speakers can hear it
    const sub = bus(1.4)
    const subVoices: [OscillatorType, number, number][] = [
      ['sine', 55, 0.35],
      ['triangle', 110, 0.18],
      ['sine', 82.4, 0.1],
    ]
    for (const [type, freq, level] of subVoices) {
      const osc = ctx.createOscillator()
      osc.type = type
      osc.frequency.value = freq
      const g = ctx.createGain()
      g.gain.value = level
      osc.connect(g)
      g.connect(sub)
      osc.start()
    }
    this.lfo(ctx, 0.06, 0.25, sub.gain)

    // 2) Dissonant pad: A, Bb (minor second), Eb (tritone), A an octave up. Each note is a detuned saw pair.
    const pad = bus(1.4)
    const padFilter = ctx.createBiquadFilter()
    padFilter.type = 'lowpass'
    padFilter.frequency.value = 700
    padFilter.Q.value = 1.2
    padFilter.connect(pad)
    for (const base of [110, 116.54, 155.56, 220]) {
      const oscs = [-7, 7].map((cents) => {
        const osc = ctx.createOscillator()
        osc.type = 'sawtooth'
        osc.frequency.value = base
        osc.detune.value = cents
        const g = ctx.createGain()
        g.gain.value = 0.07
        osc.connect(g)
        g.connect(padFilter)
        osc.start()
        return osc
      })
      this.padVoices.push({ oscs, base, semitones: 0 })
    }
    this.lfo(ctx, 0.05, 320, padFilter.frequency)
    this.lfo(ctx, 0.11, 0.2, pad.gain)

    // 3) Wind: noise through a low rumble band and a resonant howl band
    const length = ctx.sampleRate * 3
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1
    const noise = ctx.createBufferSource()
    noise.buffer = buffer
    noise.loop = true

    const rumble = ctx.createBiquadFilter()
    rumble.type = 'bandpass'
    rumble.frequency.value = 260
    rumble.Q.value = 0.8
    const howl = ctx.createBiquadFilter()
    howl.type = 'bandpass'
    howl.frequency.value = 800
    howl.Q.value = 6
    const howlLevel = ctx.createGain()
    howlLevel.gain.value = 1.6
    const windGain = ctx.createGain()
    windGain.gain.value = 0.25
    noise.connect(rumble)
    rumble.connect(windGain)
    noise.connect(howl)
    howl.connect(howlLevel)
    howlLevel.connect(windGain)
    windGain.connect(bus(1.4))
    noise.start()
    this.noiseBuffer = buffer
    this.lfo(ctx, 0.09, 0.05, windGain.gain)
    this.windGain = windGain
    this.howl = howl
  }

  // ---------- ambient movement ----------

  /** A gust of wind: volume swells while the howl band sweeps upward. */
  private gust(_ctx: AudioContext, t: number) {
    if (!this.windGain || !this.howl) return
    const peak = rand(0.8, 1.3)
    const rise = rand(1.5, 2.6)
    const fall = rand(2, 3.5)
    const g = this.windGain.gain
    g.setValueAtTime(0.25, t)
    g.linearRampToValueAtTime(peak, t + rise)
    g.linearRampToValueAtTime(0.25, t + rise + fall)
    const f = this.howl.frequency
    f.setValueAtTime(500, t)
    f.linearRampToValueAtTime(rand(900, 1300), t + rise)
    f.linearRampToValueAtTime(550, t + rise + fall)
  }

  /** Slide one pad note by a few semitones so the chord feels unstable. */
  private shiftPad() {
    const ctx = this.ctx
    if (!ctx) return
    const voice = choice(this.padVoices)
    const next = choice([-1, 0, 1, 2])
    const t = ctx.currentTime
    const target = voice.base * Math.pow(2, next / 12)
    for (const osc of voice.oscs) {
      osc.frequency.cancelScheduledValues(t)
      osc.frequency.setValueAtTime(voice.base * Math.pow(2, voice.semitones / 12), t)
      osc.frequency.linearRampToValueAtTime(target, t + 5)
    }
    voice.semitones = next
  }

  // ---------- one-shots ----------

  private route(ctx: AudioContext, source: AudioNode, wet: number) {
    if (this.fx) source.connect(this.fx)
    if (wet > 0 && this.send) {
      const w = ctx.createGain()
      w.gain.value = wet
      source.connect(w)
      w.connect(this.send)
    }
  }

  /** Route with a random stereo position. */
  private out(ctx: AudioContext, source: AudioNode, wet = 0.6) {
    if (typeof ctx.createStereoPanner === 'function') {
      const pan = ctx.createStereoPanner()
      pan.pan.value = rand(-0.8, 0.8)
      source.connect(pan)
      this.route(ctx, pan, wet)
    } else {
      this.route(ctx, source, wet)
    }
  }

  private stinger(ctx: AudioContext, t: number) {
    const r = Math.random()
    if (r < 0.2) this.clang(ctx, t)
    else if (r < 0.4) this.creak(ctx, t)
    else if (r < 0.65) this.ghostSweep(ctx, t)
    else if (r < 0.85) this.whisper(ctx, t)
    else this.screech(ctx, t)
  }

  /** Breathy whisper: band-passed noise in short, syllable-like bursts drifting across the stereo field. */
  private whisper(ctx: AudioContext, t: number) {
    if (!this.noiseBuffer) return
    const dur = rand(2.5, 3.6)
    const src = ctx.createBufferSource()
    src.buffer = this.noiseBuffer
    src.loop = true

    const band = ctx.createBiquadFilter()
    band.type = 'bandpass'
    band.Q.value = 4
    band.frequency.setValueAtTime(rand(1500, 2000), t)
    band.frequency.linearRampToValueAtTime(rand(2600, 3600), t + dur)

    const env = ctx.createGain()
    env.gain.setValueAtTime(0, t)
    let at = t + 0.1
    while (at < t + dur - 0.3) {
      const len = rand(0.12, 0.35)
      env.gain.linearRampToValueAtTime(rand(0.25, 0.5), at + len * 0.4)
      env.gain.linearRampToValueAtTime(0.02, at + len)
      at += len + rand(0.05, 0.2)
    }
    env.gain.linearRampToValueAtTime(0, t + dur)

    // Band-passed noise is quiet, so lift it before it reaches the mix.
    const boost = ctx.createGain()
    boost.gain.value = 3
    src.connect(band)
    band.connect(env)
    env.connect(boost)

    if (typeof ctx.createStereoPanner === 'function') {
      const pan = ctx.createStereoPanner()
      pan.pan.setValueAtTime(rand(-0.9, -0.3), t)
      pan.pan.linearRampToValueAtTime(rand(0.3, 0.9), t + dur)
      boost.connect(pan)
      this.route(ctx, pan, 1)
    } else {
      this.route(ctx, boost, 1)
    }
    src.start(t)
    src.stop(t + dur + 0.1)
  }

  /** Metallic, inharmonic FM bell hit. */
  private clang(ctx: AudioContext, t: number) {
    const base = choice([196, 233.08, 277.18, 311.13])
    const carrier = ctx.createOscillator()
    carrier.frequency.value = base
    const mod = ctx.createOscillator()
    mod.frequency.value = base * 1.4142
    const index = ctx.createGain()
    index.gain.setValueAtTime(base * 3.5, t)
    index.gain.exponentialRampToValueAtTime(base * 0.1, t + 2.5)
    mod.connect(index)
    index.connect(carrier.frequency)

    const env = ctx.createGain()
    env.gain.setValueAtTime(0, t)
    env.gain.linearRampToValueAtTime(0.6, t + 0.005)
    env.gain.exponentialRampToValueAtTime(0.0001, t + 3.2)
    carrier.connect(env)
    this.out(ctx, env, 0.9)
    carrier.start(t)
    mod.start(t)
    carrier.stop(t + 3.4)
    mod.stop(t + 3.4)
  }

  /** Old door creak: gliding, trembling saw through a resonant band-pass. */
  private creak(ctx: AudioContext, t: number) {
    const dur = rand(1.2, 2.2)
    const up = Math.random() < 0.5
    const osc = ctx.createOscillator()
    osc.type = 'sawtooth'
    osc.frequency.setValueAtTime(up ? 75 : 130, t)
    osc.frequency.linearRampToValueAtTime(up ? 150 : 65, t + dur)

    const band = ctx.createBiquadFilter()
    band.type = 'bandpass'
    band.Q.value = 8
    band.frequency.setValueAtTime(380, t)
    band.frequency.linearRampToValueAtTime(820, t + dur)

    const env = ctx.createGain()
    env.gain.setValueAtTime(0, t)
    env.gain.linearRampToValueAtTime(0.4, t + 0.3)
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur)

    const trem = ctx.createOscillator()
    trem.frequency.value = rand(8, 14)
    const tremAmount = ctx.createGain()
    tremAmount.gain.value = 0.12
    trem.connect(tremAmount)
    tremAmount.connect(env.gain)

    osc.connect(band)
    band.connect(env)
    this.out(ctx, env, 0.5)
    osc.start(t)
    trem.start(t)
    osc.stop(t + dur + 0.1)
    trem.stop(t + dur + 0.1)
  }

  /** Eerie voice-like glide that drifts from one ear to the other. */
  private ghostSweep(ctx: AudioContext, t: number) {
    const dur = rand(3.2, 4.8)
    const f0 = rand(260, 420)
    const f1 = f0 * rand(1.4, 2)

    const band = ctx.createBiquadFilter()
    band.type = 'bandpass'
    band.frequency.value = 900
    band.Q.value = 2
    const env = ctx.createGain()
    env.gain.setValueAtTime(0, t)
    env.gain.linearRampToValueAtTime(0.34, t + 1.2)
    env.gain.linearRampToValueAtTime(0.24, t + dur - 1)
    env.gain.linearRampToValueAtTime(0.0001, t + dur)
    band.connect(env)

    const vibrato = ctx.createOscillator()
    vibrato.frequency.value = 5.5
    const vibratoDepth = ctx.createGain()
    vibratoDepth.gain.value = 9
    vibrato.connect(vibratoDepth)

    const voices: [OscillatorType, number][] = [
      ['sine', -12],
      ['triangle', 12],
    ]
    for (const [type, detune] of voices) {
      const osc = ctx.createOscillator()
      osc.type = type
      osc.detune.value = detune
      osc.frequency.setValueAtTime(f0, t)
      osc.frequency.linearRampToValueAtTime(f1, t + dur)
      vibratoDepth.connect(osc.frequency)
      osc.connect(band)
      osc.start(t)
      osc.stop(t + dur + 0.1)
    }
    vibrato.start(t)
    vibrato.stop(t + dur + 0.1)

    if (typeof ctx.createStereoPanner === 'function') {
      const pan = ctx.createStereoPanner()
      pan.pan.setValueAtTime(-0.8, t)
      pan.pan.linearRampToValueAtTime(0.8, t + dur)
      env.connect(pan)
      this.route(ctx, pan, 0.8)
    } else {
      this.route(ctx, env, 0.8)
    }
  }

  /** Rare, short, violin-like screech with heavy reverb. */
  private screech(ctx: AudioContext, t: number) {
    const dur = 1.3
    const f0 = rand(850, 1000)
    const low = ctx.createBiquadFilter()
    low.type = 'lowpass'
    low.frequency.value = 2600
    const env = ctx.createGain()
    env.gain.setValueAtTime(0, t)
    env.gain.linearRampToValueAtTime(0.2, t + 0.15)
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    low.connect(env)

    const vibrato = ctx.createOscillator()
    vibrato.frequency.value = 7
    const vibratoDepth = ctx.createGain()
    vibratoDepth.gain.value = 25
    vibrato.connect(vibratoDepth)

    for (const detune of [-20, 20]) {
      const osc = ctx.createOscillator()
      osc.type = 'sawtooth'
      osc.detune.value = detune
      osc.frequency.setValueAtTime(f0, t)
      osc.frequency.linearRampToValueAtTime(f0 * 1.6, t + dur)
      vibratoDepth.connect(osc.frequency)
      osc.connect(low)
      osc.start(t)
      osc.stop(t + dur + 0.1)
    }
    vibrato.start(t)
    vibrato.stop(t + dur + 0.1)
    this.out(ctx, env, 1)
  }

  /** A burst of slow double thumps that swells in and fades out. */
  private heartbeat(ctx: AudioContext, t: number) {
    const beats = randInt(6, 10)
    const gap = rand(0.9, 1.1)
    for (let i = 0; i < beats; i++) {
      const level = 0.85 * Math.min(1, (i + 1) / 3, (beats - i) / 3)
      this.thump(ctx, t + i * gap, level)
      this.thump(ctx, t + i * gap + 0.32, level * 0.75)
    }
  }

  private thump(ctx: AudioContext, t: number, level: number) {
    const body = ctx.createOscillator()
    body.frequency.setValueAtTime(95, t)
    body.frequency.exponentialRampToValueAtTime(42, t + 0.2)
    // A quieter higher partner so small speakers can reproduce the beat.
    const click = ctx.createOscillator()
    click.type = 'triangle'
    click.frequency.setValueAtTime(190, t)
    click.frequency.exponentialRampToValueAtTime(90, t + 0.15)
    const clickLevel = ctx.createGain()
    clickLevel.gain.value = 0.5

    const env = ctx.createGain()
    env.gain.setValueAtTime(0, t)
    env.gain.linearRampToValueAtTime(level, t + 0.01)
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.45)
    body.connect(env)
    click.connect(clickLevel)
    clickLevel.connect(env)
    this.route(ctx, env, 0.1)
    body.start(t)
    click.start(t)
    body.stop(t + 0.5)
    click.stop(t + 0.5)
  }
}
