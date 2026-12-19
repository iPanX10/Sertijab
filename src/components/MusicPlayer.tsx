import { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play } from 'lucide-react';
import type { KenanganData } from '../data/kenangan';
import { GentleAmbientSynth } from '../utils/ambientAudio';

interface MusicPlayerProps {
  music: KenanganData['music'];
}

/**
 * Pemutar musik latar opsional.
 * Sesuai PRD: TIDAK pernah diputar otomatis; hanya berjalan saat tombol ditekan.
 */
export function MusicPlayer({ music }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [mode, setMode] = useState<'unknown' | 'file' | 'synth'>('unknown');
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<GentleAmbientSynth | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (synthRef.current) {
        synthRef.current.destroy();
        synthRef.current = null;
      }
    };
  }, []);

  if (!music.enabled) return null;

  const startSynth = () => {
    if (!synthRef.current) {
      synthRef.current = new GentleAmbientSynth();
    }
    synthRef.current.start();
    setMode('synth');
    setIsPlaying(true);
  };

  const handleToggle = async () => {
    if (isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (synthRef.current) {
        synthRef.current.stop();
      }
      setIsPlaying(false);
      return;
    }

    // Jika audioSrc kosong atau sudah jatuh ke instrumen bawaan, langsung mainkan synth
    if (!music.audioSrc.trim() || mode === 'synth') {
      startSynth();
      return;
    }

    // Coba putar file audio eksternal jika tersedia; jika tidak ada, gunakan melodi hangat bawaan
    try {
      if (!audioRef.current) {
        const audio = new Audio(music.audioSrc);
        audio.loop = true;
        audio.volume = 0.35;
        audioRef.current = audio;
      }
      await audioRef.current.play();
      setMode('file');
      setIsPlaying(true);
    } catch {
      startSynth();
    }
  };

  const label = isPlaying ? music.buttonLabelPlaying : music.buttonLabelIdle;

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      <button
        type="button"
        onClick={() => void handleToggle()}
        aria-pressed={isPlaying}
        aria-label={label}
        title={`${label} · ${music.title}`}
        className={`group relative flex h-11 w-11 items-center justify-center rounded-full shadow-[0_10px_24px_-8px_rgba(34,49,39,0.45)] transition-all active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F6B52] sm:h-auto sm:w-auto sm:justify-start sm:gap-2.5 sm:py-2.5 sm:pr-5 sm:pl-3 ${
          isPlaying
            ? 'bg-[#4F6B52] text-[#FAF8EF]'
            : 'bg-[#FFFEF8] text-[#223127] ring-1 ring-[#D6E0CD] hover:bg-[#E4ECDD]'
        }`}
      >
        {/* Cincin berdenyut halus saat musik diputar */}
        {isPlaying && (
          <span
            className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#9DB598]/50 motion-reduce:animate-none"
            aria-hidden="true"
          />
        )}

        <span
          className={`flex items-center justify-center rounded-full sm:h-8 sm:w-8 ${
            isPlaying
              ? 'text-[#FAF8EF] sm:bg-[#9DB598]/40'
              : 'text-[#4F6B52] sm:bg-[#E4ECDD]'
          }`}
        >
          {isPlaying ? (
            <Pause className="h-4.5 w-4.5 fill-current" />
          ) : (
            <Play className="ml-0.5 h-4.5 w-4.5 fill-current" />
          )}
        </span>

        {/* Teks hanya tampil di layar lebar */}
        <span className="hidden text-left leading-tight sm:block">
          <span className="flex items-center gap-1.5 text-sm font-semibold">
            <Music className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            {label}
          </span>
          <span
            className={`block max-w-[150px] truncate text-xs ${
              isPlaying ? 'text-[#E4ECDD]' : 'text-[#58695B]'
            }`}
          >
            {music.title}
          </span>
        </span>
      </button>
    </div>
  );
}
