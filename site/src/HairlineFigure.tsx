import {useEffect, useRef, useState} from 'react';
import kernelSource from '../hairline/kernel.js?raw';
import paliersSource from '../hairline/paliers.js?raw';

type Figure = {
  name: string;
  means: string;
  range: [number, number, number];
  mount: (
    host: {stage: HTMLElement; svg: SVGSVGElement; read: {textContent: string}},
    value: number,
  ) => {set: (v: number) => void; destroy: () => void};
};

// Hosts the Hairline figure the way its bench does, without the bench's
// controls: the kernel and the figure run unchanged, the stage takes the
// page's palette through the --hairline-* variables.
export function HairlineFigure({onRead}: {onRead?: (text: string) => void}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [read, setRead] = useState('rest');

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let figure: Figure | null = null;
    const HL = new Function(
      'hairline',
      `${kernelSource}\n${paliersSource}\nreturn HL;`,
    )((f: Figure) => {
      figure = f;
    });
    if (!figure) return;
    const fig = figure as Figure;
    HL.inject(document);
    stage.setAttribute('data-hairline', fig.name);
    const svg = HL.mk('svg', {viewBox: '0 0 400 320', 'aria-hidden': 'true'}, stage) as SVGSVGElement;
    const reader = {
      _t: 'rest',
      get textContent() {
        return this._t;
      },
      set textContent(v: string) {
        this._t = v;
        setRead(v);
        onRead?.(v);
      },
    };
    const handle = fig.mount({stage, svg, read: reader}, fig.range[1]);
    return () => handle.destroy();
  }, [onRead]);

  const label = read === 'rest' ? 'Survolez une marche' : read.replace('étape', 'Étape');
  return (
    <figure className="paliers">
      <div
        ref={stageRef}
        className="paliers-stage"
        role="img"
        aria-label="Six marches qui montent du diagnostic à l’usage quotidien ; la marche survolée s’élève."
      />
      <figcaption className="paliers-read" aria-live="polite">
        {label}
      </figcaption>
    </figure>
  );
}
