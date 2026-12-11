'use client';
// Marbre liquide en WebGL, repris du logo : des veines claires sur l'encre,
// déformées par le curseur. Une seule image fixe si l'animation est réduite.
import {useEffect, useRef} from 'react';

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const FRAG = `
precision highp float;
uniform vec2 r;uniform float t;uniform vec2 m;uniform float ink;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 R=mat2(.8,.6,-.6,.8);for(int i=0;i<6;i++){v+=a*n(p);p=R*p*2.02;a*=.5;}return v;}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*r)/r.y;
  vec2 mm=(m-.5*r)/r.y;
  float d=length(uv-mm);
  uv+=(uv-mm)*.35*exp(-d*d*6.);
  vec2 p=uv*1.6;
  float T=t*.035;
  vec2 q=vec2(fbm(p+T),fbm(p+vec2(5.2,1.3)-T));
  vec2 w=vec2(fbm(p+3.*q+vec2(1.7,9.2)+T*1.3),fbm(p+3.*q+vec2(8.3,2.8)));
  float f=fbm(p+3.5*w);
  float vein=abs(sin((p.x+p.y*.6)*2.2+f*9.));
  float line=pow(1.-vein,10.);
  float fine=pow(1.-abs(sin(f*34.+w.x*6.)),26.)*.55;
  vec3 col=vec3(.043,.043,.047);
  col+=vec3(.06)*f;
  vec3 bone=vec3(.95,.93,.89);
  col=mix(col,bone,clamp(line*1.05+fine,0.,1.));
  float hot=smoothstep(.62,.9,w.y)*line;
  col=mix(col,vec3(1.,.29,.11),hot*.85);
  col*=1.-ink*smoothstep(.25,1.15,length((gl_FragCoord.xy/r)-vec2(.22,.42)));
  col*=.82+.18*smoothstep(1.4,.2,length(uv));
  gl_FragColor=vec4(col,1.);
}`;

export default function Marble({className, ink = 0}: {className?: string; ink?: number}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const gl = c.getContext('webgl', {antialias: false, premultipliedAlpha: false});
    if (!gl) return;
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(prog, 'r');
    const uT = gl.getUniformLocation(prog, 't');
    const uM = gl.getUniformLocation(prog, 'm');
    gl.uniform1f(gl.getUniformLocation(prog, 'ink'), ink);

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    const mouse = {x: 0, y: 0, tx: 0, ty: 0};
    let visible = true;
    let raf = 0;
    const t0 = performance.now() - 40000;

    const size = () => {
      const w = c.clientWidth, h = c.clientHeight;
      c.width = Math.round(w * dpr * 0.75);
      c.height = Math.round(h * dpr * 0.75);
      gl.viewport(0, 0, c.width, c.height);
      gl.uniform2f(uR, c.width, c.height);
      mouse.x = mouse.tx = c.width * 0.72;
      mouse.y = mouse.ty = c.height * 0.5;
    };
    const draw = (now: number) => {
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;
      gl.uniform1f(uT, (now - t0) / 1000);
      gl.uniform2f(uM, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      draw(now);
      if (visible) raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      const b = c.getBoundingClientRect();
      mouse.tx = ((e.clientX - b.left) / b.width) * c.width;
      mouse.ty = (1 - (e.clientY - b.top) / b.height) * c.height;
    };
    size();
    const ro = new ResizeObserver(() => {
      size();
      if (still) draw(t0 + 40000);
    });
    ro.observe(c);
    if (still) {
      draw(t0 + 40000);
    } else {
      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        cancelAnimationFrame(raf);
        if (visible) raf = requestAnimationFrame(loop);
      });
      io.observe(c);
      window.addEventListener('pointermove', onMove, {passive: true});
      return () => {
        io.disconnect();
        ro.disconnect();
        cancelAnimationFrame(raf);
        window.removeEventListener('pointermove', onMove);
      };
    }
    return () => ro.disconnect();
  }, [ink]);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
