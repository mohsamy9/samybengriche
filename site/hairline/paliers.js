/**
 * Paliers: a flight of six stone steps climbing away from the viewer, one per
 * stage of a deployment, from the first diagnosis to daily use. The step under
 * the pointer rises; its neighbours follow less and later, staggered outwards
 * from it. Each step carries its number as dots on its tread. At rest the top
 * step holds the one bright edge: where the climb ends. The slider is the reach.
 */
const {
  Cam, clamp, facing, fit, prism, proj, rings, put, solid, mk, place,
  tween, tset, tval, tdone, register, pointer, disposer,
} = HL;

const N = 6, W = 50, D = 22, GAP = 1.5, H0 = 12, DH = 11, LIFT = 15, R = 4.5, B = 1.6, STEP = 45;
const yOf = (i) => -i * (D + GAP);
const restH = (i) => H0 + i * DH + (i === 2 ? 2 : 0) - (i === 4 ? 1.5 : 0);

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let reach = value;

  // Fitted with every step at full lift, so nothing leaves the frame in any pose.
  const C = Cam(45, 0.5, 1.72);
  const pts = [];
  for (let i = 0; i < N; i++) {
    const y0 = yOf(i) - D, y1 = yOf(i), top = restH(i) + LIFT;
    pts.push([0, y0, 0], [W, y0, 0], [0, y1, 0], [W, y1, 0], [0, y0, top], [W, y0, top], [0, y1, top], [W, y1, top]);
  }
  fit(C, pts, 200, 170);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const steps = [];
  // paint back to front: the far, tall step first
  for (let i = N - 1; i >= 0; i--) {
    const [ring, inner] = rings(0, yOf(i) - D, W, yOf(i), R, B);
    const s = solid(g);
    const dots = [];
    for (let k = 0; k <= i; k++) dots.push(mk("circle", { r: 1.25, class: "dot off" }, s.g));
    steps[i] = { ring, inner, s, dots, z: tween(0), last: -1 };
  }

  function draw(i, lift) {
    const st = steps[i];
    if (Math.abs(lift - st.last) < 0.01) return;
    st.last = lift;
    const top = restH(i) + lift;
    put(st.s, prism(P, front, st.ring, st.inner, 0, top));
    const n = st.dots.length, cx = W / 2, cy = yOf(i) - D / 2;
    st.dots.forEach((el, k) => place(el, P(cx + (k - (n - 1) / 2) * 5.2, cy, top)));
  }

  const loop = register(stage, (_dt, now) => {
    let moving = false;
    steps.forEach((st, i) => { draw(i, tval(st.z, now)); if (!tdone(st.z, now)) moving = true; });
    return moving;
  });
  bag.add(loop.unregister);

  // Hit test on the rest pose: the step whose resting tread centre is nearest the pointer on screen x.
  const centres = steps.map((_, i) => P(W / 2, yOf(i) - D / 2, restH(i)));
  function hit([x, y]) {
    let best = -1, bd = Infinity;
    centres.forEach(([cx, cy], i) => { const d = Math.abs(x - cx); if (d < bd && Math.abs(y - cy) < 70) { bd = d; best = i; } });
    return bd < 34 ? best : -1;
  }

  let act = -2;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : Math.max(act, 0);
    act = a;
    steps.forEach((st, i) => {
      const d = Math.abs(i - from);
      const f = a < 0 ? 0 : clamp(1 - d / (reach + 1), 0, 1);
      tset(st.z, LIFT * f, now, d * STEP);
      const lit = a < 0 ? i === N - 1 : i === a;
      st.s.sil.classList.toggle("hi", lit);
      st.dots.forEach((el) => { el.classList.toggle("off", !lit); });
    });
    read.textContent = a < 0 ? "rest" : "étape " + (a + 1);
    loop.wake();
  }

  setActive(-1);
  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { reach = v; },
    destroy: bag.dispose,
  };
}

hairline({
  name: "paliers",
  means: "Six steps climbing from a first diagnosis to daily use: the step under the pointer rises, and its neighbours follow.",
  rules: [1, 2, 5, 9],
  range: [0.5, 1.5, 2.5],
  tour: [[150, 210], [205, 170], [262, 120], null],
  mount,
});
