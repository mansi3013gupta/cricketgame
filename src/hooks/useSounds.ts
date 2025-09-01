import { useCallback, useRef, useEffect } from 'react';
import { useGameStore } from '../store/gameStore';

interface SoundMap {
  [key: string]: HTMLAudioElement;
}

export function useSounds() {
  const soundEnabled = useGameStore((state) => state.soundEnabled);
  const sounds = useRef<SoundMap>({});

  // Initialize sounds
  useEffect(() => {
    // Create Web Audio API context for better performance
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // Create simple sound effects using Web Audio API
      const createTone = (frequency: number, duration: number, type: OscillatorType = 'sine') => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
        oscillator.type = type;
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
        
        return { oscillator, gainNode, duration };
      };

      // Store audio context and tone generator
      (sounds.current as any).audioContext = audioContext;
      (sounds.current as any).createTone = createTone;
      
    } catch (error) {
      console.warn('Web Audio API not supported, falling back to HTML5 audio');
    }
  }, []);

  const playPackShake = useCallback(() => {
    if (!soundEnabled) return;
    
    try {
      const audioContext = (sounds.current as any).audioContext;
      const createTone = (sounds.current as any).createTone;
      
      if (audioContext && createTone) {
        // Create shake sound effect - low rumble
        const { oscillator } = createTone(80, 0.3, 'sawtooth');
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.3);
      }
    } catch (error) {
      console.warn('Could not play pack shake sound');
    }
  }, [soundEnabled]);

  const playCardFlip = useCallback(() => {
    if (!soundEnabled) return;
    
    try {
      const audioContext = (sounds.current as any).audioContext;
      const createTone = (sounds.current as any).createTone;
      
      if (audioContext && createTone) {
        // Create flip sound - quick chirp
        const { oscillator } = createTone(600, 0.15, 'square');
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.15);
      }
    } catch (error) {
      console.warn('Could not play card flip sound');
    }
  }, [soundEnabled]);

  const playRareReveal = useCallback(() => {
    if (!soundEnabled) return;
    
    try {
      const audioContext = (sounds.current as any).audioContext;
      const createTone = (sounds.current as any).createTone;
      
      if (audioContext && createTone) {
        // Create rare reveal sound - ascending chime
        const frequencies = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5
        frequencies.forEach((freq, index) => {
          setTimeout(() => {
            const { oscillator } = createTone(freq, 0.4, 'sine');
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.4);
          }, index * 100);
        });
      }
    } catch (error) {
      console.warn('Could not play rare reveal sound');
    }
  }, [soundEnabled]);

  const playLegendaryHit = useCallback(() => {
    if (!soundEnabled) return;
    
    try {
      const audioContext = (sounds.current as any).audioContext;
      const createTone = (sounds.current as any).createTone;
      
      if (audioContext && createTone) {
        // Create legendary hit sound - dramatic chord
        const frequencies = [130.81, 164.81, 196.00, 261.63]; // C3, E3, G3, C4
        frequencies.forEach((freq) => {
          const { oscillator } = createTone(freq, 1.5, 'sine');
          oscillator.start();
          oscillator.stop(audioContext.currentTime + 1.5);
        });
        
        // Add sparkle effect
        setTimeout(() => {
          for (let i = 0; i < 5; i++) {
            setTimeout(() => {
              const sparkleFreq = 800 + Math.random() * 400;
              const { oscillator } = createTone(sparkleFreq, 0.2, 'sine');
              oscillator.start();
              oscillator.stop(audioContext.currentTime + 0.2);
            }, i * 150);
          }
        }, 200);
      }
    } catch (error) {
      console.warn('Could not play legendary hit sound');
    }
  }, [soundEnabled]);

  const playButtonClick = useCallback(() => {
    if (!soundEnabled) return;
    
    try {
      const audioContext = (sounds.current as any).audioContext;
      const createTone = (sounds.current as any).createTone;
      
      if (audioContext && createTone) {
        // Create button click sound - quick pop
        const { oscillator } = createTone(800, 0.1, 'square');
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.1);
      }
    } catch (error) {
      console.warn('Could not play button click sound');
    }
  }, [soundEnabled]);

  return {
    playPackShake,
    playCardFlip,
    playRareReveal,
    playLegendaryHit,
    playButtonClick
  };
}