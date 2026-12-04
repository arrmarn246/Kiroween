import type { Costume, CostumeDetails } from '../types'

interface Theme {
  styling: string
  props: string
  budget: string
}

/** Theme-level advice, keyed by the id prefix used in data/costumes.ts. */
const THEMES: Record<string, Theme> = {
  sp: {
    styling: 'Go pale with a matte base, smoky charcoal around the eyes and a deep berry or blood-red lip. Slick hair back or leave it long and tousled.',
    props: 'Candle lantern, fake cobwebs or a chain necklace add instant atmosphere.',
    budget: 'Thrift black clothes, use eyeliner pencil for shadows, and skip store-bought cosplay pieces.',
  },
  cu: {
    styling: 'Keep it soft: pastel blush, small star or heart face stickers, and playful space buns, pigtails or a bow.',
    props: 'Mini candy bucket, felt pumpkin pin or a tiny plush sidekick.',
    budget: 'Felt, safety pins and a hoodie you already own cover most of the look.',
  },
  ho: {
    styling: 'Aim for film-accurate hair first, then add pale or gritty makeup. Smudged eyeliner and a little fake blood make it read as horror.',
    props: 'Pick one signature prop and keep it clearly fake: toy phone, foam blade or balloon.',
    budget: 'A thrifted base outfit plus one mask or prop is enough. Foil, cardboard and paint handle the rest.',
  },
  an: {
    styling: "Match the character's hair silhouette and color: a cheap wig, spray-on color or hair gel spikes work. Add sharp winged liner and any signature face marks like scars, whiskers or freckles.",
    props: 'Foam or cardboard weapon, headband or accessory that is easy to recognize from across the room.',
    budget: 'Cardboard, craft foam and spray paint make props. Rent or borrow a wig instead of buying.',
  },
  co: {
    styling: 'Coordinate makeup and hair so the two of you look like a set: shared color accents, matching lip shade or mirrored details.',
    props: 'One prop that links you both, such as a candle, lantern or matching handheld item.',
    budget: 'Raid both closets first. A shared color accent ties mismatched pieces together for free.',
  },
  ki: {
    styling: 'Use washable face paint or stickers instead of heavy makeup. Keep hair out of the eyes with a headband or braids so kids can see and move.',
    props: 'Soft foam wand, glow stick or light-up badge so they stay visible after dark.',
    budget: 'Craft foam, felt and double-sided tape make safe, comfy pieces. Avoid long capes near stairs.',
  },
  rm: {
    styling: 'Copy the character\'s signature hair first (a blowout, messy ponytail or clips), then keep makeup simple: glossy lip, soft liner and a little blush.',
    props: 'One recognizable prop sells the movie reference, like a notebook, paperback, phone or sash.',
    budget: 'Thrift stores are full of plaid, denim, flannel and leather jackets. Make small props from cardboard and craft paper.',
  },
  ct: {
    styling: "Copy the character's signature hair shape and color (wig, braids or ears), then use simple face paint to echo their look. Keep makeup bold, not detailed.",
    props: "Add the one item fans spot instantly, like a badge, hat, glider or plush sidekick.",
    budget: 'Color-block with clothes you own, then use felt, foam and cardboard for ears, hats and props.',
  },
  tr: {
    styling: 'Nail the era or trend with hair and makeup first: the right wig, bangs or curls, plus the signature lip or eye color.',
    props: 'Pick one trend-defining accessory such as a flip phone, sunglasses, fur coat or meme sign.',
    budget: 'Thrift stores cover most eras. Layer one statement piece over basics instead of buying a full set.',
  },
  di: {
    styling: 'Do a 5-minute face: white base or eyeliner details, then fast hair like a messy bun or slicked back style.',
    props: 'Use items from home: a scarf, sunglasses, kitchen foil or a paper plate cut into shape.',
    budget: 'Everything here should cost under a few dollars. Tape, markers and scissors do most of the work.',
  },
}

const GENERIC: Theme = {
  styling: 'Match your hair and makeup to the vibe: a bold lip or eye color, and a hairstyle that fits the character.',
  props: 'Add one handheld prop or accessory that makes the costume instantly recognizable.',
  budget: 'Start with clothes you own, then add one or two cheap thrifted or handmade pieces.',
}

/** Details to show on a card. Uses the costume's own details if present, else derives them. */
export function getDetails(costume: Costume): CostumeDetails {
  if (costume.details) return costume.details

  const theme = THEMES[costume.id.split('-')[0]] ?? GENERIC
  const lead = costume.pieces.slice(0, 2).join(' and ')

  return {
    styling: `${theme.styling} Pair it with the ${costume.vibe.toLowerCase()} mood of the look.`,
    props: `${theme.props} Build around: ${lead}.`,
    budget: `${costume.diyTip} ${theme.budget}`,
  }
}
