"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type EnginePhase = "standby" | "cranking" | "idle" | "revving" | "shutdown";

interface IgnitionAudioState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  energy: number; // 0..1 live RMS
  bins: number[]; // 24 normalized frequency bars 0..1
  phase: EnginePhase;
  toggleIgnition: () => void;
  seekAndPlay: (timeSec: number) => void;
}

const IgnitionAudioContext = createContext<IgnitionAudioState | null>(null);

export function useIgnitionAudio() {
  const ctx = useContext(IgnitionAudioContext);
  if (!ctx) {
    throw new Error("useIgnitionAudio must be used within IgnitionAudioProvider");
  }
  return ctx;
}

function getEnginePhase(isPlaying: boolean, t: number): EnginePhase {
  if (!isPlaying) return "standby";
  if (t < 3.1) return "cranking";
  if ((t >= 8.5 && t <= 14.3)) return "revving";
  if (t >= 17.6) return "shutdown";
  return "idle";
}

const EMPTY_BINS = Array.from({ length: 24 }, () => 0);

export function IgnitionAudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceAttachedRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(21.04);
  const [energy, setEnergy] = useState(0);
  const [bins, setBins] = useState<number[]>(EMPTY_BINS);

  const ensureAnalyser = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      ctxRef.current = new AudioCtx();
    }
    if (ctxRef.current.state === "suspended") {
      await ctxRef.current.resume();
    }
    if (!sourceAttachedRef.current && ctxRef.current) {
      const source = ctxRef.current.createMediaElementSource(audio);
      const analyser = ctxRef.current.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.78;
      source.connect(analyser);
      analyser.connect(ctxRef.current.destination);
      analyserRef.current = analyser;
      sourceAttachedRef.current = true;
    }
  }, []);

  const stopMeter = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setEnergy(0);
    setBins(EMPTY_BINS);
  }, []);

  const startMeter = useCallback(() => {
    const tick = () => {
      const analyser = analyserRef.current;
      const audio = audioRef.current;
      if (analyser && audio && !audio.paused) {
        const data = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteFrequencyData(data);

        let sum = 0;
        const barCount = 24;
        const nextBins: number[] = [];
        const step = Math.max(1, Math.floor((data.length * 0.7) / barCount));

        for (let i = 0; i < barCount; i++) {
          const val = data[Math.min(data.length - 1, i * step)] / 255;
          nextBins.push(val);
        }
        for (let i = 0; i < data.length * 0.65; i++) {
          sum += data[i];
        }
        const avg = sum / Math.max(1, Math.floor(data.length * 0.65) * 255);
        setEnergy(Math.min(1, avg * 1.65));
        setBins(nextBins);
        setCurrentTime(audio.currentTime);
        rafRef.current = requestAnimationFrame(tick);
      } else {
        stopMeter();
      }
    };
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);
  }, [stopMeter]);

  useEffect(() => {
    const audio = new Audio("/sound/gt_sound.wav");
    audio.preload = "metadata";
    audioRef.current = audio;

    const onLoaded = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
    };
    const onEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
      stopMeter();
    };
    const onPause = () => {
      setIsPlaying(false);
      stopMeter();
    };
    const onPlay = () => {
      setIsPlaying(true);
      startMeter();
    };

    audio.addEventListener("loadedmetadata", onLoaded);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("play", onPlay);

    return () => {
      stopMeter();
      audio.pause();
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("play", onPlay);
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, [startMeter, stopMeter]);

  const toggleIgnition = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    await ensureAnalyser();
    if (audio.currentTime >= (audio.duration || 21) - 0.3) {
      audio.currentTime = 0;
    }
    await audio.play().catch(() => {});
  }, [ensureAnalyser]);

  const seekAndPlay = useCallback(
    async (timeSec: number) => {
      const audio = audioRef.current;
      if (!audio) return;
      await ensureAnalyser();
      audio.currentTime = Math.max(0, Math.min(timeSec, audio.duration || 20));
      setCurrentTime(audio.currentTime);
      await audio.play().catch(() => {});
    },
    [ensureAnalyser]
  );

  const phase = getEnginePhase(isPlaying, currentTime);

  return (
    <IgnitionAudioContext.Provider
      value={{
        isPlaying,
        currentTime,
        duration,
        energy,
        bins,
        phase,
        toggleIgnition,
        seekAndPlay,
      }}
    >
      {children}
    </IgnitionAudioContext.Provider>
  );
}
