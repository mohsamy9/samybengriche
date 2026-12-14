'use client';
// Lecteur de l'extrait généré : 64 barres tirées de l'onde réelle du fichier,
// qui se remplissent pendant la lecture. Clic ou flèches pour se déplacer.
import {useEffect, useRef, useState} from 'react';
import type {VoiceText} from '@/data/types';

const time = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export default function Voice({src, bars: BARS = 64, t: text}: {src: string; bars?: number; t: VoiceText}) {
  const audio = useRef<HTMLAudioElement>(null);
  const [peaks, setPeaks] = useState<number[]>(() => Array.from({length: BARS}, (_, i) => 0.25 + 0.2 * Math.abs(Math.sin(i * 1.7))));
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);
  const [dur, setDur] = useState(66);

  useEffect(() => {
    let off = false;
    (async () => {
      try {
        const buf = await (await fetch(src)).arrayBuffer();
        const ctx = new OfflineAudioContext(1, 1, 22050);
        const data = (await ctx.decodeAudioData(buf)).getChannelData(0);
        const size = Math.floor(data.length / BARS);
        const out: number[] = [];
        for (let i = 0; i < BARS; i++) {
          let sum = 0;
          for (let j = 0; j < size; j += 16) sum += Math.abs(data[i * size + j]);
          out.push(sum / (size / 16));
        }
        const max = Math.max(...out);
        if (!off) setPeaks(out.map((v) => 0.12 + 0.88 * (v / max)));
      } catch {}
    })();
    return () => {
      off = true;
    };
  }, [src, BARS]);

  useEffect(() => {
    const a = audio.current!;
    const up = () => setT(a.currentTime);
    const meta = () => setDur(a.duration || 66);
    const end = () => setPlaying(false);
    a.addEventListener('timeupdate', up);
    a.addEventListener('loadedmetadata', meta);
    a.addEventListener('ended', end);
    return () => {
      a.removeEventListener('timeupdate', up);
      a.removeEventListener('loadedmetadata', meta);
      a.removeEventListener('ended', end);
    };
  }, []);

  const toggle = () => {
    const a = audio.current!;
    if (a.paused) {
      a.play();
      setPlaying(true);
    } else {
      a.pause();
      setPlaying(false);
    }
  };
  const seek = (k: number) => {
    const a = audio.current!;
    a.currentTime = Math.max(0, Math.min(dur, k * dur));
    setT(a.currentTime);
  };
  const k = t / dur;

  return (
    <div className={`voice${playing ? ' is-playing' : ''}`}>
      <audio ref={audio} src={src} preload="metadata" />
      <button className="voice-play" onClick={toggle} aria-label={playing ? text.pause : text.play}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5.5v13l11-6.5z" />}
        </svg>
      </button>
      <div
        className="voice-wave"
        role="slider"
        tabIndex={0}
        aria-label={text.position}
        aria-valuemin={0}
        aria-valuemax={Math.round(dur)}
        aria-valuenow={Math.round(t)}
        aria-valuetext={`${time(t)} ${text.of} ${time(dur)}`}
        onClick={(e) => {
          const b = e.currentTarget.getBoundingClientRect();
          seek((e.clientX - b.left) / b.width);
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') seek((t + 5) / dur);
          if (e.key === 'ArrowLeft') seek((t - 5) / dur);
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            toggle();
          }
        }}
      >
        {peaks.map((p, i) => (
          <span
            key={i}
            className={i / BARS < k ? 'is-past' : ''}
            style={{'--h': p, '--d': `${(i % 8) * 60}ms`} as React.CSSProperties}
          />
        ))}
      </div>
      <span className="voice-time">
        {time(t)} / {time(dur)}
      </span>
    </div>
  );
}
