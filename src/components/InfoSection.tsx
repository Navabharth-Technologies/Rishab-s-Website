import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

type MoveKey = "squat" | "arm" | "knee" | "bend";

const EXERCISES: Array<{
  move: MoveKey;
  area: "legs" | "arms" | "trunk";
  name: string;
  muscles: string;
  start: string;
  steps: string[];
  mistake: string;
  why: string;
  easier: string;
}> = [
  {
    move: "squat",
    area: "legs",
    name: "Squat",
    muscles: "Thighs, buttocks and trunk",
    start: "Stand with feet about hip to shoulder width apart.",
    steps: [
      "Send your hips back as if sitting.",
      "Bend as far as is comfortable, heels down.",
      "Press through your feet to stand tall.",
    ],
    mistake: "Knees rolling inwards or heels lifting.",
    why: "Helps with stairs, lifting and getting out of a chair.",
    easier: "Sit down to a high chair and stand up again.",
  },
  {
    move: "arm",
    area: "arms",
    name: "Arm raise",
    muscles: "Shoulders and upper back",
    start: "Stand or sit tall, arms by your sides.",
    steps: [
      "Lift your arms out to the side.",
      "Stop where it stays comfortable.",
      "Lower slowly with control.",
    ],
    mistake: "Shrugging the shoulders or arching the back.",
    why: "Helps with reaching shelves and dressing.",
    easier: "Raise one arm at a time, with elbows bent.",
  },
  {
    move: "knee",
    area: "legs",
    name: "Seated knee extension",
    muscles: "Front of the thigh (quadriceps)",
    start: "Sit tall on a firm chair, feet on the floor.",
    steps: [
      "Straighten one knee.",
      "Pause briefly at the top.",
      "Lower the foot slowly, then repeat.",
    ],
    mistake: "Swinging the leg or leaning back.",
    why: "Strong thigh muscles help support the knee.",
    easier: "Lift only part of the way.",
  },
  {
    move: "bend",
    area: "trunk",
    name: "Side bend",
    muscles: "Sides of the trunk and spine",
    start: "Stand with feet hip width apart.",
    steps: [
      "Slide one hand down your thigh.",
      "Keep your chest facing forward.",
      "Return to upright and change sides.",
    ],
    mistake: "Twisting or bending forwards.",
    why: "Keeps the spine moving for everyday turning and reaching.",
    easier: "Do it seated, with a smaller range.",
  },
];

const STAGES = [
  ["Calm", "Ease pain and swelling while keeping gentle movement."],
  ["Move", "Win back comfortable joint range."],
  ["Strengthen", "Add load gradually to muscles and tendons."],
  ["Return", "Practise work, sport and daily tasks."],
];

function Body3D({
  move,
  area,
  playing,
}: {
  move: MoveKey;
  area: "legs" | "arms" | "trunk";
  playing: boolean;
}) {
  const host = useRef<HTMLDivElement | null>(null);
  const live = useRef({ move, area, playing });
  live.current = { move, area, playing };

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
    cam.position.set(3.6, 2, 5.2);
    const gl = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    gl.setPixelRatio(Math.min(devicePixelRatio, 2));
    el.appendChild(gl.domElement);
    const orbit = new OrbitControls(cam, gl.domElement);
    orbit.target.set(0, 1.3, 0);
    orbit.enableZoom = false;
    scene.add(new THREE.HemisphereLight(0xffffff, 0x334488, 2.4));
    const sun = new THREE.DirectionalLight(0xffffff, 1.5);
    sun.position.set(3, 5, 4);
    scene.add(sun);
    const mat = (c: string) =>
      new THREE.MeshStandardMaterial({ color: c, roughness: 0.45 });
    const m = {
      legs: mat("#8fa3d9"),
      arms: mat("#8fa3d9"),
      trunk: mat("#8fa3d9"),
    };
    const joint = mat("#12129a");
    const group = (p: THREE.Object3D, x: number, y: number, z = 0) => {
      const g = new THREE.Group();
      g.position.set(x, y, z);
      p.add(g);
      return g;
    };
    const mesh = (
      p: THREE.Object3D,
      geo: THREE.BufferGeometry,
      material: THREE.Material,
      y = 0
    ) => {
      const s = new THREE.Mesh(geo, material);
      s.position.y = y;
      p.add(s);
      return s;
    };
    const ball = (
      p: THREE.Object3D,
      r: number,
      material: THREE.Material,
      y = 0
    ) => mesh(p, new THREE.SphereGeometry(r, 24, 16), material, y);
    const bone = (
      p: THREE.Object3D,
      r: number,
      len: number,
      material: THREE.Material,
      dir: number
    ) =>
      mesh(
        p,
        new THREE.CapsuleGeometry(r, len - r, 8, 16),
        material,
        (dir * len) / 2
      );
    const hips = group(scene, 0, 1.5);
    ball(hips, 0.2, m.trunk).scale.set(1.3, 0.8, 0.9);
    const torso = group(hips, 0, 0);
    bone(torso, 0.22, 0.75, m.trunk, 1);
    ball(torso, 0.2, m.trunk, 1.14);
    ball(torso, 0.07, joint, 0.93);
    const limb = (
      parent: THREE.Object3D,
      x: number,
      y: number,
      l1: number,
      l2: number,
      r: number,
      material: THREE.Material,
      dir = -1
    ) => {
      const top = group(parent, x, y);
      ball(top, r * 1.15, joint);
      bone(top, r, l1, material, dir);
      const low = group(top, 0, dir * l1);
      ball(low, r, joint);
      bone(low, r * 0.8, l2, material, dir);
      return { top, low, end: group(low, 0, dir * l2) };
    };
    const arms = [-1, 1].map((s) => {
      const a = limb(torso, s * 0.34, 0.78, 0.5, 0.48, 0.09, m.arms);
      ball(a.end, 0.08, joint);
      return { ...a, s };
    });
    const legs = [-1, 1].map((s) => {
      const l = limb(hips, s * 0.17, -0.05, 0.72, 0.72, 0.12, m.legs);
      mesh(l.end, new THREE.BoxGeometry(0.2, 0.09, 0.36), joint).position.z =
        0.09;
      return l;
    });
    const chair = mesh(
      scene,
      new THREE.BoxGeometry(0.8, 0.12, 0.6),
      mat("#19b7a5"),
      0.6
    );
    chair.position.z = -0.05;
    mesh(
      scene,
      new THREE.CylinderGeometry(1.3, 1.3, 0.05, 48),
      mat("#cfe3ff"),
      -0.06
    );
    const size = new ResizeObserver(() => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      gl.setSize(w, h);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    });
    size.observe(el);
    let t = 0;
    let last = performance.now();
    gl.setAnimationLoop((now) => {
      const { move: mv, area: ar, playing: pl } = live.current;
      if (pl) t += (now - last) / 1000;
      last = now;
      const k = (1 - Math.cos(t * 1.8)) / 2;
      (
        Object.entries(m) as Array<
          [keyof typeof m, THREE.MeshStandardMaterial]
        >
      ).forEach(([n, v]) => v.color.set(n === ar ? "#ff6b5e" : "#8fa3d9"));
      chair.visible = mv === "knee";
      const sq = mv === "squat" ? k * 0.95 : 0;
      hips.position.y = mv === "knee" ? 0.82 : 0.1 + 1.44 * Math.cos(sq);
      torso.rotation.set(
        sq * 0.6,
        0,
        mv === "bend" ? Math.sin(t * 0.9) * 0.45 : 0
      );
      legs.forEach((l, i) => {
        l.top.rotation.x = mv === "knee" ? -Math.PI / 2 : -sq;
        l.low.rotation.x =
          mv === "knee" ? (Math.PI / 2) * (i ? 1 - k : 1) : sq * 2;
        l.end.rotation.x = mv === "knee" ? 0 : -sq;
      });
      arms.forEach((a) =>
        a.top.rotation.set(
          -sq * 1.4,
          0,
          a.s * (mv === "arm" ? 0.1 + k * 2.6 : 0.1)
        )
      );
      orbit.update();
      gl.render(scene, cam);
    });
    return () => {
      gl.setAnimationLoop(null);
      size.disconnect();
      orbit.dispose();
      gl.dispose();
      gl.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={host}
      className="rj-canvas"
      role="img"
      aria-label={`3D robotic figure doing ${move}`}
    />
  );
}

function Exercise({ e, i }: { e: (typeof EXERCISES)[number]; i: number }) {
  const ref = useRef<HTMLElement | null>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const on = () => {
      if (!ref.current) return;
      const r = ref.current.getBoundingClientRect();
      const p = -r.top / (r.height - innerHeight);
      setStep(p < 0.2 ? 0 : p < 0.45 ? 1 : 2);
    };
    on();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => {
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
    };
  }, []);

  return (
    <section ref={ref} className="rj-track">
      <div className={`rj-pin s${step} ${i % 2 ? "right" : "left"}`}>
        <h2 className="rj-title">{e.name}</h2>
        <div className="rj-media">
          <Body3D move={e.move} area={e.area} playing={step > 0} />
        </div>
        <div className="rj-info">
          <h3>{e.name}</h3>
          <div className="rj-tags">
            {e.muscles.split(/, | and /).map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
          <p>
            <b>Start:</b> {e.start}
          </p>
          <ol>
            {e.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <p>
            <b>Why it helps:</b> {e.why}
          </p>
          <p>
            <b>Avoid:</b> {e.mistake}
          </p>
          <p>
            <b>Easier option:</b> {e.easier}
          </p>
          <p className="rj-note">
            Your physiotherapist sets the repetitions. Stop if pain gets worse.
          </p>
        </div>
      </div>
    </section>
  );
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode | ((on: boolean) => ReactNode);
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([x]) => {
        setOn(x.isIntersecting);
      },
      { threshold: 0.2 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`rj-rev ${on ? "on" : ""} ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {typeof children === "function" ? children(on) : children}
    </div>
  );
}

function Type({
  text,
  on,
  delay,
}: {
  text: string;
  on: boolean;
  delay: number;
}) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on) {
      setN(0);
      return;
    }
    let timer = setTimeout(function tick() {
      setN((v) => {
        if (v < text.length) timer = setTimeout(tick, 28);
        return v + 1;
      });
    }, delay);
    return () => clearTimeout(timer);
  }, [on, text, delay]);

  return (
    <>
      <span aria-hidden="true">{text.slice(0, n)}</span>
      <span style={{ opacity: 0 }} aria-hidden="true">
        {text.slice(n)}
      </span>
      <span className="rj-sr">{text}</span>
    </>
  );
}

const CSS = `@import url("https://fonts.googleapis.com/css2?family=Figtree:wght@400;700&family=Sora:wght@700;800&display=swap");
.rj{--nav:74px;background:#F2F8FF;color:#16204a;font-family:Figtree,sans-serif}
.rj *{box-sizing:border-box;margin:0}
.rj h2{font:800 clamp(34px,6vw,96px)/1.1 Sora,sans-serif;color:#12129a}
.rj h3{font:700 clamp(20px,2.2vw,36px)/1.25 Sora,sans-serif;color:#12129a}
.rj p,.rj li{font-size:clamp(14px,min(1.2vw,2.1vh),21px);line-height:1.5}
.rj-full{padding:36px 5vw;display:flex;flex-direction:column;justify-content:center;gap:20px}
.rj-intro{min-height:calc(100svh - var(--nav));text-align:center;align-items:center}
.rj-track{height:340vh}
.rj-pin{position:sticky;top:var(--nav);height:calc(100svh - var(--nav));overflow:hidden}
.rj-title{position:absolute;inset:0;display:grid;place-items:center;text-align:center;padding:20px;transition:.6s}
.rj-pin:not(.s0) .rj-title{opacity:0;transform:scale(1.4);pointer-events:none}
.rj-media,.rj-info{position:absolute;transition:all .9s cubic-bezier(.6,0,.2,1)}
.rj-media{inset:0;opacity:0;transform:translateY(-100%)}
.s1 .rj-media,.s2 .rj-media{opacity:1;transform:none}
.rj-canvas{width:100%;height:100%;cursor:grab;touch-action:none}
.s2.left .rj-media{right:52%}.s2.right .rj-media{left:52%}
.rj-info{top:0;bottom:0;width:52%;overflow-y:auto;display:flex;flex-direction:column;justify-content:safe center;gap:min(14px,1.6vh);padding:2vh 4vw;opacity:0;visibility:hidden}
.left .rj-info{right:0;transform:translateX(60px)}.right .rj-info{left:0;transform:translateX(-60px)}
.s2 .rj-info{opacity:1;visibility:visible;transform:none}
.rj-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;width:100%}
.rj-card{height:100%;background:var(--c);padding:28px;border-radius:24px;min-height:230px;color:#fff;box-shadow:0 18px 36px #12129a33}
.rj-card h3{margin-bottom:14px;color:#fff}
.rj-rev{opacity:0;transform:translateX(-80px);transition-property:opacity,transform;transition-duration:.8s}
.rj-rev.on{opacity:1;transform:none}
.rj-alert{background:#fff0ee;border-left:10px solid #e0362c;border-radius:18px;padding:clamp(24px,5vw,64px)}
.rj-tags{display:flex;flex-wrap:wrap;gap:8px}
.rj-tags span{padding:7px 14px;border-radius:99px;font-weight:700;font-size:14px;color:#fff;background:#00796b}
.rj-tags span:nth-child(2){background:#c2185b}.rj-tags span:nth-child(3){background:#4527a0}
.rj-info p:has(>b){background:#fff;border-left:5px solid #00a894;border-radius:10px;padding:6px 12px}
.rj-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
@media(max-width:860px){
.s2.left .rj-media,.s2.right .rj-media{left:0;right:0;bottom:58%}
.rj-info{top:42%;width:100%;justify-content:flex-start}
.rj-grid{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.rj *{transition:none!important}}`;
const TINTS = [
  "linear-gradient(145deg,#c2185b,#6a1b9a)",
  "linear-gradient(145deg,#00796b,#01579b)",
  "linear-gradient(145deg,#bf360c,#ad1457)",
  "linear-gradient(145deg,#4527a0,#1565c0)",
];

export function InfoSection() {
  return (
    <section id="info" className="rj">
      <style>{CSS}</style>
      <header className="rj-full rj-intro">
        <h2>Move better, recover smarter</h2>
        <p>Scroll to follow each exercise and learn how rehab works.</p>
      </header>
      {EXERCISES.map((e, i) => (
        <Exercise key={e.move} e={e} i={i} />
      ))}
      <section className="rj-full">
        <h3>The four stages of rehab</h3>
        <div className="rj-grid">
          {STAGES.map(([t, b], i) => (
            <Reveal key={t} delay={i * 0.35}>
              {(on) => (
                <div
                  className="rj-card"
                  style={{ "--c": TINTS[i] } as CSSProperties}
                >
                  <h3>
                    {i + 1}. {t}
                  </h3>
                  <p>
                    <Type text={b} on={on} delay={500 + i * 900} />
                  </p>
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </section>
    </section>
  );
}
