import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CharacterPanel from '../components/CharacterPanel'
import ChoiceButtons from '../components/ChoiceButtons'
import StoryBox from '../components/StoryBox'

const STORAGE_KEY = 'malvex-character'
const GROQ_MODEL = 'llama-3.3-70b-versatile'
const GROQ_CHAT_COMPLETIONS_URL = 'https://api.groq.com/openai/v1/chat/completions'
const AMBIENT_MUSIC_URL = 'https://opengameart.org/sites/default/files/Medieval%20fair%20loop.ogg'
const SYSTEM_PROMPT =
  'You are the narrator of a dark medieval RPG. Keep responses to 3-4 sentences max. End EVERY response with exactly 3 choices formatted like: [1] choice one [2] choice two [3] choice three. When the story involves a fight, describe the enemy and include combat choices like Attack, Defend, Use Item, or Flee. When the player takes damage, output a special tag like [DAMAGE:20]. When the player finds gold, output [GOLD:10]. When the player finds an item, output [ITEM:sword].'

function getSavedCharacter() {
  const fallback = {
    name: 'Unnamed Hero',
    className: 'Wanderer',
    health: 100,
    gold: 25,
    inventory: [],
  }

  try {
    const savedCharacter = JSON.parse(localStorage.getItem(STORAGE_KEY))

    return {
      ...fallback,
      ...(savedCharacter ?? {}),
      inventory: savedCharacter?.inventory ?? fallback.inventory,
    }
  } catch {
    return fallback
  }
}

function parseStoryResponse(content) {
  const choicePattern = /\[(1|2|3)]\s*([^[]+)/g
  const effectPattern = /\[(DAMAGE|GOLD|ITEM):([^\]]+)]/g
  const choices = []
  const effects = {
    damage: 0,
    gold: 0,
    items: [],
  }
  let match

  while ((match = choicePattern.exec(content)) !== null) {
    choices.push(match[2].trim())
  }

  while ((match = effectPattern.exec(content)) !== null) {
    const effectType = match[1]
    const effectValue = match[2].trim()

    if (effectType === 'DAMAGE') {
      effects.damage += Number(effectValue) || 0
    }

    if (effectType === 'GOLD') {
      effects.gold += Number(effectValue) || 0
    }

    if (effectType === 'ITEM' && effectValue) {
      effects.items.push(effectValue)
    }
  }

  return {
    story: content.replace(choicePattern, '').replace(effectPattern, '').trim(),
    choices: choices.slice(0, 3),
    effects,
  }
}

async function requestStory(messages) {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY?.trim()

  if (!apiKey || apiKey === 'your_groq_api_key_here') {
    throw new Error('Missing VITE_GROQ_API_KEY in .env')
  }

  const requestBody = {
    model: GROQ_MODEL,
    messages,
    temperature: 0.8,
  }

  const response = await fetch(GROQ_CHAT_COMPLETIONS_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(requestBody),
  })

  if (!response.ok) {
    const errorBody = await response.text()
    console.error('Groq API error', {
      status: response.status,
      statusText: response.statusText,
      body: errorBody,
      requestBody,
    })
    throw new Error(`Groq API returned ${response.status}: ${errorBody}`)
  }

  const data = await response.json()
  return data.choices?.[0]?.message?.content ?? ''
}

function Game() {
  const navigate = useNavigate()
  const [character, setCharacter] = useState(() => getSavedCharacter())
  const [messages, setMessages] = useState([])
  const [story, setStory] = useState('')
  const [storyHistory, setStoryHistory] = useState([])
  const [choices, setChoices] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [isMuted, setIsMuted] = useState(false)
  const [hasStartedMusic, setHasStartedMusic] = useState(false)
  const hasStarted = useRef(false)
  const storyRef = useRef('')
  const characterRef = useRef(character)
  const audioContextRef = useRef(null)
  const ambientMusicRef = useRef(null)
  const isMutedRef = useRef(false)
  const hasStartedMusicRef = useRef(false)
  const hasPlayerChosenRef = useRef(false)

  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      const AudioContext = window.AudioContext || window.webkitAudioContext
      audioContextRef.current = new AudioContext()
    }

    return audioContextRef.current
  }, [])

  const createGain = useCallback((context, volume) => {
    const gain = context.createGain()
    gain.gain.setValueAtTime(volume, context.currentTime)
    gain.connect(context.destination)
    return gain
  }, [])

  const playTone = useCallback(({ frequency, endFrequency, duration, type = 'sine', volume = 0.08 }) => {
    if (isMutedRef.current) {
      return
    }

    const context = getAudioContext()
    const oscillator = context.createOscillator()
    const gain = createGain(context, volume)

    oscillator.type = type
    oscillator.frequency.setValueAtTime(frequency, context.currentTime)

    if (endFrequency) {
      oscillator.frequency.exponentialRampToValueAtTime(endFrequency, context.currentTime + duration)
    }

    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration)
    oscillator.connect(gain)
    oscillator.start()
    oscillator.stop(context.currentTime + duration)
  }, [createGain, getAudioContext])

  const playNoise = useCallback(({ duration, volume = 0.08 }) => {
    if (isMutedRef.current) {
      return
    }

    const context = getAudioContext()
    const buffer = context.createBuffer(1, context.sampleRate * duration, context.sampleRate)
    const output = buffer.getChannelData(0)

    for (let index = 0; index < output.length; index += 1) {
      output[index] = (Math.random() * 2 - 1) * (1 - index / output.length)
    }

    const noise = context.createBufferSource()
    const gain = createGain(context, volume)

    noise.buffer = buffer
    noise.connect(gain)
    noise.start()
  }, [createGain, getAudioContext])

  const playSoundEffect = useCallback((effect) => {
    if (isMutedRef.current) {
      return
    }

    if (effect === 'choice') {
      playNoise({ duration: 0.16, volume: 0.035 })
      playTone({ frequency: 620, endFrequency: 180, duration: 0.18, type: 'triangle', volume: 0.035 })
    }

    if (effect === 'damage') {
      playNoise({ duration: 0.24, volume: 0.08 })
      playTone({ frequency: 110, endFrequency: 55, duration: 0.26, type: 'sawtooth', volume: 0.045 })
    }

    if (effect === 'gold') {
      playTone({ frequency: 880, endFrequency: 1320, duration: 0.12, type: 'sine', volume: 0.04 })
      window.setTimeout(() => {
        playTone({ frequency: 1320, endFrequency: 980, duration: 0.16, type: 'sine', volume: 0.035 })
      }, 90)
    }

    if (effect === 'gameOver') {
      playTone({ frequency: 220, endFrequency: 82, duration: 0.8, type: 'sawtooth', volume: 0.075 })
      window.setTimeout(() => {
        playTone({ frequency: 146, endFrequency: 55, duration: 0.9, type: 'triangle', volume: 0.06 })
      }, 160)
    }
  }, [playNoise, playTone])

  const ensureAmbientMusic = useCallback(() => {
    if (
      !ambientMusicRef.current ||
      isMutedRef.current ||
      !hasStartedMusicRef.current ||
      document.hidden
    ) {
      return
    }

    ambientMusicRef.current.play().catch(() => {
      // Browsers may require a player interaction before audio can begin.
    })
  }, [])

  const applyCombatEffects = useCallback(
    (effects) => {
      const nextCharacter = {
        ...characterRef.current,
        health: Math.max(0, characterRef.current.health - effects.damage),
        gold: characterRef.current.gold + effects.gold,
        inventory: [...characterRef.current.inventory, ...effects.items],
      }

      characterRef.current = nextCharacter
      setCharacter(nextCharacter)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextCharacter))

      if (effects.damage > 0 && hasPlayerChosenRef.current) {
        playSoundEffect('damage')
      }

      if (effects.gold > 0 && hasPlayerChosenRef.current) {
        playSoundEffect('gold')
      }

      if (nextCharacter.health <= 0) {
        if (hasPlayerChosenRef.current) {
          playSoundEffect('gameOver')
        }
        window.setTimeout(() => {
          navigate('/game-over')
        }, 650)
      }
    },
    [navigate, playSoundEffect],
  )

  const sendToNarrator = useCallback(async (nextMessages) => {
    setIsLoading(true)
    setError('')
    setChoices([])

    try {
      const content = await requestStory(nextMessages)
      const parsedResponse = parseStoryResponse(content)
      const updatedMessages = [
        ...nextMessages,
        {
          role: 'assistant',
          content,
        },
      ]

      setMessages(updatedMessages)
      applyCombatEffects(parsedResponse.effects)
      setStoryHistory((previousHistory) => {
        if (!storyRef.current) {
          return previousHistory
        }

        return [...previousHistory, storyRef.current]
      })
      storyRef.current = parsedResponse.story
      setStory(parsedResponse.story)
      setChoices(parsedResponse.choices)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setIsLoading(false)
    }
  }, [applyCombatEffects])

  useEffect(() => {
    if (hasStarted.current) {
      return
    }

    hasStarted.current = true
    console.log('VITE_GROQ_API_KEY:', import.meta.env.VITE_GROQ_API_KEY)

    function killAmbientMusic() {
      if (!ambientMusicRef.current) {
        return
      }

      ambientMusicRef.current.pause()
      ambientMusicRef.current.src = ''
      ambientMusicRef.current.load()
      ambientMusicRef.current = null
    }

    killAmbientMusic()

    ambientMusicRef.current = new Audio(AMBIENT_MUSIC_URL)
    ambientMusicRef.current.loop = true
    ambientMusicRef.current.volume = 0.16
    ambientMusicRef.current.muted = false

    function handleVisibilityChange() {
      if (!ambientMusicRef.current) {
        return
      }

      if (document.hidden) {
        ambientMusicRef.current.pause()
        return
      }

      if (hasStartedMusicRef.current) {
        ensureAmbientMusic()
      }
    }

    function handlePageExit() {
      killAmbientMusic()
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    window.addEventListener('beforeunload', handlePageExit)
    window.addEventListener('pagehide', handlePageExit)

    const savedCharacter = getSavedCharacter()
    const openingMessages = [
      {
        role: 'system',
        content: SYSTEM_PROMPT,
      },
      {
        role: 'user',
        content: `My name is ${savedCharacter.name} and I am a ${savedCharacter.className}. Begin my story.`,
      },
    ]

    queueMicrotask(() => {
      sendToNarrator(openingMessages)
    })

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('beforeunload', handlePageExit)
      window.removeEventListener('pagehide', handlePageExit)
      killAmbientMusic()
    }
  }, [ensureAmbientMusic, sendToNarrator])

  function handleChoiceSelect(choice) {
    hasPlayerChosenRef.current = true
    playSoundEffect('choice')
    sendToNarrator([
      ...messages,
      {
        role: 'user',
        content: choice,
      },
    ])
  }

  function handlePlayMusic() {
    hasStartedMusicRef.current = true
    setHasStartedMusic(true)
    isMutedRef.current = false
    setIsMuted(false)
    ensureAmbientMusic()
  }

  function handleToggleMute() {
    setIsMuted((currentValue) => {
      const nextValue = !currentValue
      isMutedRef.current = nextValue

      if (nextValue) {
        ambientMusicRef.current?.pause()
      } else if (hasStartedMusicRef.current) {
        ensureAmbientMusic()
      }

      return nextValue
    })
  }

  return (
    <main className="game-page">
      <header className="game-header">
        <div>
          <p className="eyebrow">The adventure awaits</p>
          <h1>Malvex</h1>
          <p className="game-subtitle">Chronicles of the Dark Crownlands</p>
        </div>
        <button
          className="music-start-button"
          type="button"
          onClick={handlePlayMusic}
          disabled={hasStartedMusic && !isMuted}
        >
          🎵 Play Music
        </button>
        <button
          className="audio-toggle"
          type="button"
          onClick={handleToggleMute}
          aria-label={isMuted ? 'Unmute game audio' : 'Mute game audio'}
        >
          {isMuted ? '🔇' : '🔊'}
        </button>
      </header>

      <section className="game-layout" aria-label="Game screen">
        <CharacterPanel character={character} />
        <div className="story-column">
          <StoryBox
            error={error}
            isLoading={isLoading}
            story={story}
            storyHistory={storyHistory}
          />
          <ChoiceButtons choices={choices} disabled={isLoading} onChoiceSelect={handleChoiceSelect} />
        </div>
      </section>
    </main>
  )
}

export default Game
