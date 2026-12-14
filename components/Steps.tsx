'use client';
// Six étapes en panneaux : celui qu'on survole ou qu'on touche s'ouvre.
import {useState} from 'react';
import type {Stage} from '@/data/types';

export default function Steps({stages, deliverables}: {stages: Stage[]; deliverables: string}) {
  const [on, setOn] = useState(0);
  return (
    <ol className="steps">
      {stages.map((s, i) => (
        <li key={s.title} className={on === i ? 'is-on' : ''} onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(i)}>
          <button type="button" aria-expanded={on === i} aria-controls={`step-${i}`} onClick={() => setOn(i)} onFocus={() => setOn(i)}>
            <span className="steps-n">{i + 1}</span>
            <span className="steps-t">{s.title}</span>
          </button>
          <div className="steps-body" id={`step-${i}`}>
            <p>{s.text}</p>
            <p><strong>{deliverables}</strong> {s.out}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
