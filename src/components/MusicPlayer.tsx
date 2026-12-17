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

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      <button
        type="button"
        onClick={() => void handleToggle()}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? music.buttonLabelPlaying : music.buttonLabelIdle}
        className={`group flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-left shadow-[0_12px_30px_-8px_rgba(43,33,24,0.28)] backdrop-blur-md transition-all active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5633C] ${
          isPlaying
            ? 'border-[#B5633C]/40 bg-[#2B2118] text-[#FFFDF9]'
            : 'border-[#E7DCCD] bg-[#FFFDF9]/95 text-[#2B2118] hover:bg-[#F4EDE2]'
        }`}
      >
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
            isPlaying
              ? 'bg-[#B5633C] text-[#FFFDF9]'
              : 'bg-[#F4EDE2] text-[#B5633C] group-hover:bg-[#E7DCCD]'
          }`}
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5 fill-current" />
          ) : (
            <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
          )}
        </span>

        <div className="pr-1 leading-tight">
          <span className="flex items-center gap-1.5 text-xs font-semibold">
            <Music className="h-3 w-3 opacity-80" aria-hidden="true" />
            <span>
              {isPlaying ? music.buttonLabelPlaying : music.buttonLabelIdle}
            </span>
          </span>
          <span
            className={`block max-w-[130px] truncate text-[11px] ${
              isPlaying ? 'text-[#E7DCCD]' : 'text-[#6B5A4E]'
            }`}
          >
            {music.title}
          </span>
        </div>

        {/* Bar equalizer sederhana, aktif hanya saat musik diputar */}
        {isPlaying && (
          <span className="flex h-4 items-end gap-0.5 pr-0.5" aria-hidden="true">
            <span className="w-0.5 animate-pulse rounded-full bg-[#D69F66] h-2" />
            <span className="w-0.5 animate-bounce rounded-full bg-[#D69F66] h-3.5" />
            <span className="w-0.5 animate-pulse rounded-full bg-[#D69F66] h-2.5" />
          </span>
        )}
      </button>
    </div>
  );
}
