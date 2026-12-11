'use client';
// La photo du hero gravée en lignes : l'épaisseur de chaque ligne suit la
// lumière de l'image. Sous le pointeur, la vraie photo réapparaît.
// Rien ne tourne en boucle : on ne redessine que pendant un changement.
import {useEffect, useRef} from 'react';

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const FRAG = `
precision highp float;
uniform sampler2D img;uniform vec2 res,off,scale,m;uniform float gap,grow,lens;
float lum(vec2 u){return dot(texture2D(img,u).rgb,vec3(.3,.59,.11));}
void main(){
  vec2 px=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y);
  vec2 uv=(px-off)/scale;
  float bend=(lum(uv)-.5)*gap*.9;
  float y=px.y+bend;
  float row=(floor(y/gap)+.5)*gap;
  vec2 s=vec2(uv.x,(row-bend-off.y)/scale.y);
  vec2 dx=vec2(gap*.35/scale.x,0.);
  float l=(lum(s)+lum(s+dx)+lum(s-dx))/3.;
  l=smoothstep(.04,.82,l);
  float sweep=clamp(grow*1.6-px.x/res.x*.6,0.,1.);
  float w=gap*.47*l*sweep;
  float line=1.-smoothstep(w-.8,w+.8,abs(y-row));
  line*=step(.02,w/gap);
  vec3 bg=vec3(.051,.047,.067);
  vec3 col=mix(bg,mix(vec3(.35,.17,.82),vec3(.80,.73,1.),l),line);
  float d=distance(px,m);
  float k=smoothstep(lens,lens*.97,d);
  col=mix(col,texture2D(img,uv).rgb,k);
  gl_FragColor=vec4(col,1.);
}`;

export default function Engraving({src}: {src: string}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const gl = c.getContext('webgl', {antialias: false});
    if (!gl) return;
    const prog = gl.createProgram()!;
    for (const [type, code] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, code);
      gl.compileShader(s);
      gl.attachShader(prog, s);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const loc = {res: u('res'), off: u('off'), scale: u('scale'), m: u('m'), gap: u('gap'), grow: u('grow'), lens: u('lens')};

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const host = c.parentElement!;
    const pos = {x: 0, y: 0, r: 0, tx: 0, ty: 0, tr: 0};
    let grow = still ? 1 : 0;
    let start = 0;
    let raf = 0;
    let dpr = 1;
    let ready = false;
    const pic = new Image();

    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      const w = (c.width = Math.round(c.clientWidth * dpr));
      const h = (c.height = Math.round(c.clientHeight * dpr));
      gl.viewport(0, 0, w, h);
      // Place la silhouette à droite sur grand écran, en haut sur téléphone
      const wide = w > h;
      const [fx, fy] = [0.505, 0.5];
      const [tx, ty] = wide ? [0.7, 0.5] : [0.5, 0.36];
      const ratio = pic.naturalHeight / pic.naturalWidth;
      const sw = Math.max((tx * w) / fx, ((1 - tx) * w) / (1 - fx), (ty * h) / fy / ratio, ((1 - ty) * h) / (1 - fy) / ratio);
      gl.uniform2f(loc.res, w, h);
      gl.uniform2f(loc.scale, sw, sw * ratio);
      gl.uniform2f(loc.off, tx * w - fx * sw, ty * h - fy * sw * ratio);
      gl.uniform1f(loc.gap, (wide ? 8 : 6) * dpr);
    };
    const draw = (now: number) => {
      raf = 0;
      if (!start) start = now;
      if (!still) grow = Math.min(1, (now - start) / 1300);
      const e = still ? 1 : 0.18;
      pos.x += (pos.tx - pos.x) * e;
      pos.y += (pos.ty - pos.y) * e;
      pos.r += (pos.tr - pos.r) * e;
      gl.uniform1f(loc.grow, 1 - Math.pow(1 - grow, 3));
      gl.uniform2f(loc.m, pos.x * dpr, pos.y * dpr);
      gl.uniform1f(loc.lens, Math.max(0.01, pos.r * dpr));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (grow < 1 || Math.abs(pos.tr - pos.r) + Math.abs(pos.tx - pos.x) + Math.abs(pos.ty - pos.y) > 0.5) ask();
    };
    const ask = () => {
      if (ready && !raf) raf = requestAnimationFrame(draw);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const b = c.getBoundingClientRect();
      pos.tx = e.clientX - b.left;
      pos.ty = e.clientY - b.top;
      if (pos.r < 1) [pos.x, pos.y] = [pos.tx, pos.ty];
      pos.tr = (e.target as HTMLElement).closest('a, h1, p') ? 0 : 130;
      ask();
    };
    const leave = () => {
      pos.tr = 0;
      ask();
    };
    const ro = new ResizeObserver(() => {
      if (!ready) return;
      size();
      ask();
    });
    pic.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, pic);
      for (const [k, v] of [
        [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
        [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      ]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      ready = true;
      size();
      ro.observe(c);
      c.classList.add('is-ready');
      ask();
    };
    pic.src = src;
    host.addEventListener('pointermove', move, {passive: true});
    host.addEventListener('pointerleave', leave);
    return () => {
      pic.onload = null;
      cancelAnimationFrame(raf);
      ro.disconnect();
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
    };
  }, [src]);
  return <canvas ref={ref} className="hero-canvas" aria-hidden="true" />;
}
