import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { SONGS_MANIFEST, SongTrack } from '../data/songs';

export interface AudioErrorInfo {
  messageAr: string;
}

export interface GlobalAudioContextValue {
  tracks: SongTrack[];
  currentTrack: SongTrack;
  currentIndex: number;
  isPlaying: boolean;
  isLoading: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  error: AudioErrorInfo | null;
  isQueueOpen: boolean;
  isExpanded: boolean;
  frequencyBars: number[];
  setQueueOpen: (open: boolean) => void;
  setExpanded: (expanded: boolean) => void;
  selectTrack: (trackId: string, autoPlay?: boolean) => void;
  togglePlayPause: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  seekTo: (timeSeconds: number) => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
  clearError: () => void;
}

const GlobalAudioContext = createContext<GlobalAudioContextValue | null>(null);

const BAR_COUNT = 16;
const IDLE_BARS = new Array<number>(BAR_COUNT).fill(0.08);

export const GlobalAudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const tracks = SONGS_MANIFEST;
  const [currentTrackId, setCurrentTrackId] = useState<string>(SONGS_MANIFEST[2].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [error, setError] = useState<AudioErrorInfo | null>(null);
  const [isQueueOpen, setQueueOpen] = useState(false);
  const [isExpanded, setExpanded] = useState(false);
  const [frequencyBars, setFrequencyBars] = useState<number[]>(IDLE_BARS);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const loadedSrcRef = useRef<string>('');
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafRef = useRef<number | null>(null);
  const currentIndexRef = useRef<number>(2);

  const currentIndex = useMemo(() => {
    const idx = tracks.findIndex((t) => t.id === currentTrackId);
    return idx >= 0 ? idx : 0;
  }, [tracks, currentTrackId]);

  currentIndexRef.current = currentIndex;
  const currentTrack = tracks[currentIndex] ?? tracks[0];

  const ensureAnalyser = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || analyserRef.current) return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.78;
      const source = ctx.createMediaElementSource(audio);
      source.connect(analyser);
      analyser.connect(ctx.destination);
      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
    } catch {
      // Ignore if Web Audio graph cannot be attached
    }
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isPlaying || reducedMotion || !analyserRef.current) {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      setFrequencyBars(IDLE_BARS);
      return;
    }

    const analyser = analyserRef.current;
    const data = new Uint8Array(analyser.frequencyBinCount);

    const tick = () => {
      analyser.getByteFrequencyData(data);
      const next: number[] = [];
      for (let i = 0; i < BAR_COUNT; i++) {
        const binIndex = Math.min(
          data.length - 1,
          Math.floor((i / BAR_COUNT) * (data.length * 0.75))
        );
        next.push(Math.max(0.1, data[binIndex] / 255));
      }
      setFrequencyBars(next);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isPlaying]);

  const loadAndPlay = useCallback(
    async (track: SongTrack, shouldPlay: boolean) => {
      const audio = audioRef.current;
      if (!audio) return;

      setError(null);

      if (loadedSrcRef.current !== track.audioSrc) {
        loadedSrcRef.current = track.audioSrc;
        audio.src = track.audioSrc;
        audio.load();
        setCurrentTime(0);
        setDuration(0);
      }

      if (!shouldPlay) {
        audio.pause();
        setIsPlaying(false);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      try {
        ensureAnalyser();
        if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
          await audioCtxRef.current.resume();
        }
        await audio.play();
        setIsPlaying(true);
        setIsLoading(false);
      } catch {
        setIsPlaying(false);
        setIsLoading(false);
        setError({
          messageAr: `أغنية «${track.titleAr}» ستتوفر للاستماع قريباً.`,
        });
      }
    },
    [ensureAnalyser]
  );

  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'none';
    audio.volume = volume;
    audioRef.current = audio;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime || 0);
    const handleDuration = () => {
      if (Number.isFinite(audio.duration)) setDuration(audio.duration);
    };
    const handleWaiting = () => setIsLoading(true);
    const handleCanPlay = () => setIsLoading(false);
    const handlePlaying = () => {
      setIsPlaying(true);
      setIsLoading(false);
      setError(null);
    };
    const handlePause = () => {
      setIsPlaying(false);
      setIsLoading(false);
    };
    const handleEnded = () => {
      const nextIdx = (currentIndexRef.current + 1) % tracks.length;
      const next = tracks[nextIdx];
      if (next) {
        setCurrentTrackId(next.id);
        void loadAndPlay(next, true);
      }
    };
    const handleError = () => {
      setIsPlaying(false);
      setIsLoading(false);
      const current = tracks[currentIndexRef.current];
      if (!current) return;
      setError({
        messageAr: `أغنية «${current.titleAr}» ستتوفر للاستماع قريباً.`,
      });
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleDuration);
    audio.addEventListener('durationchange', handleDuration);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleDuration);
      audio.removeEventListener('durationchange', handleDuration);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audio.src = '';
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  const selectTrack = useCallback(
    (trackId: string, autoPlay = true) => {
      const target = tracks.find((t) => t.id === trackId);
      if (!target) return;

      if (target.id === currentTrackId && loadedSrcRef.current === target.audioSrc) {
        if (autoPlay) {
          const audio = audioRef.current;
          if (audio && !audio.paused) {
            audio.pause();
          } else {
            void loadAndPlay(target, true);
          }
        }
        return;
      }

      setCurrentTrackId(target.id);
      void loadAndPlay(target, autoPlay);
    },
    [currentTrackId, loadAndPlay, tracks]
  );

  const togglePlayPause = useCallback(() => {
    const audio = audioRef.current;
    const track = tracks[currentIndexRef.current];
    if (!audio || !track) return;

    if (isPlaying && !audio.paused) {
      audio.pause();
      setIsPlaying(false);
    } else {
      void loadAndPlay(track, true);
    }
  }, [isPlaying, loadAndPlay, tracks]);

  const nextTrack = useCallback(() => {
    const nextIdx = (currentIndexRef.current + 1) % tracks.length;
    const next = tracks[nextIdx];
    if (!next) return;
    setCurrentTrackId(next.id);
    void loadAndPlay(next, true);
  }, [loadAndPlay, tracks]);

  const prevTrack = useCallback(() => {
    const audio = audioRef.current;
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      setCurrentTime(0);
      return;
    }
    const prevIdx = (currentIndexRef.current - 1 + tracks.length) % tracks.length;
    const prev = tracks[prevIdx];
    if (!prev) return;
    setCurrentTrackId(prev.id);
    void loadAndPlay(prev, true);
  }, [loadAndPlay, tracks]);

  const seekTo = useCallback((timeSeconds: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    const clamped = Math.max(0, Math.min(audio.duration, timeSeconds));
    audio.currentTime = clamped;
    setCurrentTime(clamped);
  }, []);

  const setVolume = useCallback((nextVol: number) => {
    const clamped = Math.max(0, Math.min(1, nextVol));
    setVolumeState(clamped);
    if (clamped > 0) setIsMuted(false);
  }, []);

  const toggleMute = useCallback(() => setIsMuted((prev) => !prev), []);
  const clearError = useCallback(() => setError(null), []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== 'Space') return;
      const tag = (e.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'button' || tag === 'a') return;
      if (isPlaying || loadedSrcRef.current) {
        e.preventDefault();
        togglePlayPause();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPlaying, togglePlayPause]);

  const value = useMemo<GlobalAudioContextValue>(
    () => ({
      tracks,
      currentTrack,
      currentIndex,
      isPlaying,
      isLoading,
      currentTime,
      duration,
      volume,
      isMuted,
      error,
      isQueueOpen,
      isExpanded,
      frequencyBars,
      setQueueOpen,
      setExpanded,
      selectTrack,
      togglePlayPause,
      nextTrack,
      prevTrack,
      seekTo,
      setVolume,
      toggleMute,
      clearError,
    }),
    [
      tracks,
      currentTrack,
      currentIndex,
      isPlaying,
      isLoading,
      currentTime,
      duration,
      volume,
      isMuted,
      error,
      isQueueOpen,
      isExpanded,
      frequencyBars,
      selectTrack,
      togglePlayPause,
      nextTrack,
      prevTrack,
      seekTo,
      setVolume,
      toggleMute,
      clearError,
    ]
  );

  return <GlobalAudioContext.Provider value={value}>{children}</GlobalAudioContext.Provider>;
};

export function useGlobalAudio(): GlobalAudioContextValue {
  const ctx = useContext(GlobalAudioContext);
  if (!ctx) {
    throw new Error('useGlobalAudio must be used inside GlobalAudioProvider');
  }
  return ctx;
}

export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
