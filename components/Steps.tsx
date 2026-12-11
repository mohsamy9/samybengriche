'use client';
// Six étapes en panneaux : celui qu'on survole ou qu'on touche s'ouvre.
import {useState} from 'react';
import {STAGES} from '@/data/content';

export default function Steps() {
  const [on, setOn] = useState(0);
  return (
    <ol className="steps">
      {STAGES.map((s, i) => (
        <li key={s.title} className={on === i ? 'is-on' : ''} onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(i)}>
          <button type="button" aria-expanded={on === i} aria-controls={`etape-${i}`} onClick={() => setOn(i)} onFocus={() => setOn(i)}>
            <span className="steps-n">{i + 1}</span>
            <span className="steps-t">{s.title}</span>
          </button>
          <div className="steps-body" id={`etape-${i}`}>
            <p>{s.text}</p>
            <p><strong>Livrables :</strong> {s.out}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
