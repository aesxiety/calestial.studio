"use client";

import { useEffect, useRef, useState } from "react";

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const collapseTimerRef = useRef<number | null>(null);

  const stopAmbient = () => {
    oscillatorsRef.current.forEach((oscillator) => {
      try {
        oscillator.stop();
      } catch {
        // The oscillator may already be stopped.
      }
    });
    oscillatorsRef.current = [];
    setIsPlaying(false);
  };

  const startAmbient = async () => {
    try {
      if (!audioContextRef.current) {
        const AudioContextConstructor =
          window.AudioContext ??
          (window as typeof window & {
            webkitAudioContext?: typeof AudioContext;
          }).webkitAudioContext;

        if (!AudioContextConstructor) {
          setIsSupported(false);
          return;
        }

        const context = new AudioContextConstructor();
        const gain = context.createGain();
        gain.gain.value = 0.018;
        gain.connect(context.destination);
        audioContextRef.current = context;
        gainRef.current = gain;

        [196, 246.94, 293.66].forEach((frequency, index) => {
          const oscillator = context.createOscillator();
          const oscillatorGain = context.createGain();
          oscillator.type = index === 0 ? "sine" : "triangle";
          oscillator.frequency.value = frequency;
          oscillatorGain.gain.value = index === 0 ? 0.45 : 0.18;
          oscillator.connect(oscillatorGain);
          oscillatorGain.connect(gain);
          oscillator.start();
          oscillatorsRef.current.push(oscillator);
        });
      }

      await audioContextRef.current.resume();
      setIsSupported(true);
      setIsPlaying(true);
    } catch {
      setIsSupported(false);
    }
  };

  useEffect(() => {
    return () => {
      if (collapseTimerRef.current !== null) {
        window.clearTimeout(collapseTimerRef.current);
      }
      stopAmbient();
      void audioContextRef.current?.close();
    };
  }, []);

  if (!isSupported) return null;

  const handleToggle = () => {
    if (isPlaying) {
      stopAmbient();
    } else {
      void startAmbient();
    }

    setIsExpanded(true);
    if (collapseTimerRef.current !== null) {
      window.clearTimeout(collapseTimerRef.current);
    }
    collapseTimerRef.current = window.setTimeout(() => {
      setIsExpanded(false);
      collapseTimerRef.current = null;
    }, 2000);
  };

  return (
    <button
      type="button"
      className={`music-toggle ${isPlaying ? "music-playing" : ""} ${isExpanded ? "music-toggle-expanded" : ""}`}
      aria-label={isPlaying ? "Matikan musik latar" : "Nyalakan musik latar"}
      aria-pressed={isPlaying}
      onClick={handleToggle}
    >
      <span className="music-icon" aria-hidden="true">
        {isPlaying ? "Ⅱ" : "♪"}
      </span>
      {isExpanded ? (
        <span className="music-label">
          {isPlaying ? "Musik hidup" : "Musik mati"}
        </span>
      ) : null}
    </button>
  );
}
