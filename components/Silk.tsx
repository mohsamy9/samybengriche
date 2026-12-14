'use client';
// Tissu à bandes bleues et noires qui ondule, et que le pointeur soulève.
// En pause hors de l'écran, image fixe si l'animation est réduite.
import {useEffect, useRef} from 'react';

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const FRAG = `
precision highp float;
uniform vec2 r,m;uniform float t,dim,lite,soft;
float wave(vec2 u){
  float T=t*.32;
  float w=.11*sin(u.y*2.7+T+u.x*1.2)+.055*sin(u.y*5.1-T*1.4+u.x*2.9)+.03*sin(u.y*9.-T*.8-u.x*4.);
  vec2 d=u-m;
  return w-d.x*.5*exp(-dot(d,d)*7.);
}
float height(vec2 u){
  float s=u.x+wave(u)+.22*u.y;
  return .5*sin(s*7.+sin(u.y*2.+t*.2))+.22*sin(s*15.-u.y*3.+t*.25);
}
void main(){
  vec2 u=gl_FragCoord.xy/r.y;
  float s=u.x+wave(u)+.22*u.y;
  float b=sin(s*13.);
  float aa=13.*2./r.y;
  float stripe=smoothstep(-aa,aa,b);
  vec2 e=vec2(.004,0.);
  float h=height(u);
  vec3 n=normalize(vec3((h-height(u+e.xy))/e.x*.11,(h-height(u+e.yx))/e.x*.11,1.));
  vec3 l=normalize(vec3(-.55,.5,.75));
  float diff=clamp(dot(n,l),0.,1.);
  float spec=pow(clamp(dot(reflect(-l,n),vec3(0.,0.,1.)),0.,1.),22.);
  vec3 blue=vec3(0.,0.,1.)*(.22+.95*diff)+vec3(.55,.55,1.)*spec*.4;
  vec3 black=vec3(.02,.024,.034)*(.6+diff)+vec3(.25,.33,.5)*spec*.28;
  vec3 col=mix(black,blue,stripe);
  vec2 q=gl_FragCoord.xy/r;
  col*=1.-dim*(1.-smoothstep(.15,.8,q.x+q.y*.25));
  if(lite>.5){
    vec3 white=vec3(.94,.955,.985)*(.7+.36*diff)+vec3(1.)*spec*.12;
    col=mix(white,vec3(0.,0.,1.)*(.5+.6*diff)+vec3(.55,.55,1.)*spec*.4,stripe);
    // Le tissu pâlit sous le texte : à gauche sur écran large, en bas sur téléphone
    float k=r.x>r.y?smoothstep(.5,1.02,q.x+q.y*.12):smoothstep(.62,.95,q.y);
    if(soft>.5&&r.x<=r.y)k=0.;
    col=mix(vec3(1.),col,.07+.93*k);
  }
  gl_FragColor=vec4(col,1.);
}`;

export default function Silk({className, dim = 0.5, soft = false}: {className?: string; dim?: number; soft?: boolean}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const gl = c.getContext('webgl', {antialias: false});
    if (!gl) return;
    const prog = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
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
    const [uR, uT, uM] = [u('r'), u('t'), u('m')];
    gl.uniform1f(u('dim'), dim);
    gl.uniform1f(u('soft'), soft ? 1 : 0);
    const theme = () => gl.uniform1f(u('lite'), document.documentElement.dataset.theme === 'light' ? 1 : 0);
    theme();

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ptr = {x: -2, y: 0.5, tx: -2, ty: 0.5};
    let raf = 0;
    const draw = (now: number) => {
      ptr.x += (ptr.tx - ptr.x) * 0.07;
      ptr.y += (ptr.ty - ptr.y) * 0.07;
      gl.uniform1f(uT, still ? 12 : 12 + now / 1000);
      gl.uniform2f(uM, ptr.x, ptr.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const size = () => {
      const k = Math.min(devicePixelRatio || 1, 1.5);
      c.width = Math.round(c.clientWidth * k);
      c.height = Math.round(c.clientHeight * k);
      gl.viewport(0, 0, c.width, c.height);
      gl.uniform2f(uR, c.width, c.height);
      draw(performance.now());
    };
    const move = (e: PointerEvent) => {
      const b = c.getBoundingClientRect();
      ptr.tx = (e.clientX - b.left) / b.height;
      ptr.ty = 1 - (e.clientY - b.top) / b.height;
      if (ptr.x < -1) [ptr.x, ptr.y] = [ptr.tx, ptr.ty];
    };
    const ro = new ResizeObserver(size);
    ro.observe(c);
    const mo = new MutationObserver(() => {
      theme();
      draw(performance.now());
    });
    mo.observe(document.documentElement, {attributeFilter: ['data-theme']});
    if (still) return () => {
      ro.disconnect();
      mo.disconnect();
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(loop);
    });
    io.observe(c);
    addEventListener('pointermove', move, {passive: true});
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      removeEventListener('pointermove', move);
    };
  }, [dim, soft]);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
