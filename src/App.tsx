import { useState } from 'react'
import Ambient from './components/Ambient'
import Decor from './components/Decor'
import SoundButton from './components/SoundButton'
import WelcomeScreen from './components/WelcomeScreen'
import ChatScreen from './components/ChatScreen'
import { useSoundscape } from './hooks/useSoundscape'

export default function App() {
  const [started, setStarted] = useState(false)
  const sound = useSoundscape()

  return (
    <div className="relative h-dvh w-full min-w-0 overflow-hidden overflow-x-hidden bg-ink">
      <Ambient />
      <Decor view={started ? 'chat' : 'welcome'} />
      {started ? (
        <ChatScreen sound={sound} />
      ) : (
        <>
          <div className="absolute right-4 top-10 z-20 sm:right-6">
            <SoundButton {...sound} />
          </div>
          <WelcomeScreen onStart={() => setStarted(true)} />
        </>
      )}
    </div>
  )
}
