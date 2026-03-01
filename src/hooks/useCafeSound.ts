import { Howl } from 'howler'
import { useEffect, useRef } from 'react'

const sounds: Record<string, Howl> = {}

function getSound(name: string): Howl {
  if (!sounds[name]) {
    sounds[name] = new Howl({
      src: [`/sounds/${name}.mp3`],
      volume: 0.4,
      preload: true,
    })
  }
  return sounds[name]
}

export function playSound(name: 'cafe-pour' | 'cafe-register' | 'cafe-paper') {
  try {
    getSound(name).play()
  } catch {
    // Sounds are non-critical, fail silently
  }
}

export function usePreloadSounds() {
  const loaded = useRef(false)
  useEffect(() => {
    if (loaded.current) return
    loaded.current = true
    // Preload all cafe sounds
    getSound('cafe-pour')
    getSound('cafe-register')
    getSound('cafe-paper')
  }, [])
}
