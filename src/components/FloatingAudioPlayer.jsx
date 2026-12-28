import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export function FloatingAudioPlayer() {
  const audioRef = useRef(null);
  const userPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const startPlayback = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || userPausedRef.current) return false;

    try {
      audio.muted = false;
      audio.volume = 0.55;
      await audio.play();
      setIsPlaying(true);
      return true;
    } catch {
      setIsPlaying(false);
      return false;
    }
  }, []);

  useEffect(() => {
    // 1. Attempt immediate unmuted autoplay on load (succeeds when browser permits)
    startPlayback();

    // 2. If browser autoplay policy blocks initial load, start on the very first user gesture
    const handleFirstGesture = async (event) => {
      // Let the button handle its own click without double-triggering
      if (event.target?.closest?.('[data-audio-toggle="true"]')) return;
      if (userPausedRef.current) return;

      const started = await startPlayback();
      if (started) {
        cleanup();
      }
    };

    const cleanup = () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('touchstart', handleFirstGesture);
      window.removeEventListener('mousedown', handleFirstGesture);
      window.removeEventListener('click', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };

    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('touchstart', handleFirstGesture, { passive: true });
    window.addEventListener('mousedown', handleFirstGesture, { passive: true });
    window.addEventListener('click', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture);

    return cleanup;
  }, [startPlayback]);

  const handleToggle = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    // If audio is paused (either by user or blocked by browser autoplay), play immediately on 1 click
    if (audio.paused || audio.muted) {
      userPausedRef.current = false;
      await startPlayback();
    } else {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
    }
  }, [startPlayback]);

  return (
    <>
      <audio
        ref={audioRef}
        src="/assets/Bg_sound.m4a"
        autoPlay
        loop
        preload="auto"
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <button
        type="button"
        data-audio-toggle="true"
        onClick={handleToggle}
        aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
        title={isPlaying ? 'Mute Music' : 'Play Music'}
        className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-[max(1rem,env(safe-area-inset-left))] z-50 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#E7CB83]/85 bg-[#7A1C1C]/90 text-[#FFF4D6] shadow-[0_6px_18px_rgba(46,10,10,0.45)] backdrop-blur-md transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
      >
        {isPlaying && (
          <span
            className="pointer-events-none absolute inset-0 rounded-full border border-[#E7CB83]/70 animate-ping"
            style={{ animationDuration: '2.4s' }}
            aria-hidden="true"
          />
        )}
        {isPlaying ? (
          <Volume2 className="relative z-10 h-5 w-5" />
        ) : (
          <VolumeX className="relative z-10 h-5 w-5 opacity-85" />
        )}
      </button>
    </>
  );
}
