import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const V = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z);
const at = (g: THREE.BufferGeometry, x = 0, y = 0, z = 0, rz = 0) =>
  g.rotateZ(rz).translate(x, y, z);
const cyl = (r: number, h: number) => new THREE.CylinderGeometry(r, r, h, 20);
const ball = (r: number) => new THREE.SphereGeometry(r, 24, 16);
const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
const ring = (r: number, t: number) => new THREE.TorusGeometry(r, t, 12, 32);
const H = Math.PI / 2;

const TOOLS = [
  {
    g: () => [
      at(cyl(0.09, 0.9), 0, 0, 0, H),
      ...[-1, 1].flatMap((s) => [
        at(cyl(0.34, 0.18), s * 0.36, 0, 0, H),
        at(cyl(0.25, 0.1), s * 0.5, 0, 0, H),
      ]),
    ],
    c: "#12129a",
    m: 0.8,
    r: 0.25,
  },
  {
    g: () => [
      at(cyl(0.12, 0.8), 0, 0, 0, H),
      ...[-1, 1].flatMap((s) => [
        at(ball(0.18), s * 0.44, 0.12),
        at(ball(0.18), s * 0.44, -0.12),
      ]),
    ],
    c: "#c9a671",
    m: 0,
    r: 0.55,
  },
  {
    g: () => [at(ball(0.38), 0, -0.14), at(ring(0.23, 0.08), 0, 0.22)],
    c: "#26305f",
    m: 0.6,
    r: 0.35,
  },
  { g: () => [ball(0.48)], c: "#0a84ff", m: 0.1, r: 0.18 },
  {
    g: () => [
      at(cyl(0.26, 0.9), 0, 0, 0, H),
      ...[-0.3, 0, 0.3].map((x) =>
        ring(0.27, 0.045).rotateY(H).translate(x, 0, 0)
      ),
    ],
    c: "#009e8e",
    m: 0,
    r: 0.7,
  },
  {
    g: () => [ring(0.33, 0.14), ring(0.12, 0.05)],
    c: "#3b47c4",
    m: 0.9,
    r: 0.2,
  },
];

export function Preloader({
  name = "RISHAB",
  onComplete,
  duration = 4500,
}: {
  name?: string;
  onComplete: () => void;
  duration?: number;
}) {
  const host = useRef<HTMLDivElement | null>(null);
  const done = useRef(onComplete);
  const [leaving, setLeaving] = useState(false);
  const [showSubtitle, setShowSubtitle] = useState(false);
  done.current = onComplete;

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = new THREE.WebGLRenderer({ antialias: true });
    gl.setPixelRatio(Math.min(devicePixelRatio, 2));
    gl.setClearColor(0xffffff);
    el.appendChild(gl.domElement);
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(30, 1, 1, 500);
    const pm = new THREE.PMREMGenerator(gl);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    const sun = new THREE.DirectionalLight(0xffffff, 1.2);
    sun.position.set(5, 10, 8);
    scene.add(sun);

    const cv = document.createElement("canvas");
    const cx = cv.getContext("2d", { willReadFrequently: true });
    cv.width = 1200;
    cv.height = 240;
    const spots: THREE.Vector3[] = [];
    if (cx) {
      cx.font = "900 200px Arial Black, Arial, sans-serif";
      cx.textAlign = "center";
      cx.textBaseline = "middle";
      cx.fillText(name, 600, 125, 1160);
      const px = cx.getImageData(0, 0, 1200, 240).data;
      for (let y = 4; y < 240; y += 9)
        for (let x = 4; x < 1200; x += 9)
          if (px[(y * 1200 + x) * 4 + 3] > 128)
            spots.push(V((x - 600) / 13, (120 - y) / 13));
    }

    const dummy = new THREE.Object3D();
    const material = () =>
      new THREE.MeshStandardMaterial({
        color: "#111111",
        metalness: 0.35,
        roughness: 0.45,
      });

    const sets = TOOLS.map((t, k) => {
      const mine = spots.filter(
        (_, i) => (i * 7 + Math.floor(i / 6)) % TOOLS.length === k
      );
      const merged = mergeGeometries(t.g());
      const mesh = new THREE.InstancedMesh(merged, material(), mine.length);
      mesh.frustumCulled = false;
      scene.add(mesh);
      const parts = mine.map((to) => ({
        to,
        from: V(
          THREE.MathUtils.randFloatSpread(130),
          THREE.MathUtils.randFloatSpread(80),
          THREE.MathUtils.randFloat(-40, 45)
        ),
        delay: Math.random() * 1.3,
        spin: Math.random() * 9 - 4.5,
        tilt: Math.random() * 0.8 - 0.4,
      }));
      return { mesh, parts };
    });

    const machine = (list: THREE.BufferGeometry[]) => {
      const m = new THREE.Mesh(
        mergeGeometries(list),
        material()
      );
      scene.add(m);
      return m;
    };
    const machines = [
      machine([
        box(9, 0.8, 3),
        at(box(0.35, 5, 0.35), 3.8, 2.6, 1.2),
        at(box(0.35, 5, 0.35), 3.8, 2.6, -1.2),
        at(box(1, 1.2, 2.8), 3.8, 5.2),
        at(cyl(0.18, 3.6), 2.2, 4.2, 1.2, H),
      ]),
      machine([
        at(ring(1.7, 0.3), 2, 0),
        at(ring(1.1, 0.25), -2.4, -0.4),
        at(cyl(0.25, 4.6), -0.2, 0.9, 0, 1.2),
        at(cyl(0.25, 3.4), -1.6, 1.4, 0, -0.35),
        at(box(1.7, 0.45, 1), -2.3, 3.2),
        at(cyl(0.25, 4), 2, 2, 0, 0.1),
        at(cyl(0.2, 1.8), 1.5, 4, 0, H),
      ]),
      machine([
        at(box(8, 0.9, 3), 0, 1),
        at(box(2.4, 0.7, 3), 4.6, 1.8, 0, 0.45),
        ...[-3.3, 3.3].flatMap((x) => [
          at(cyl(0.2, 2.6), x, -0.6, 1.1),
          at(cyl(0.2, 2.6), x, -0.6, -1.1),
        ]),
      ]),
    ];

    let spread = 22;
    let low = -14;
    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      const a = w / h;
      gl.setSize(w, h);
      cam.aspect = a;
      cam.updateProjectionMatrix();
      cam.position.z = Math.max(
        108 / (2 * Math.tan(THREE.MathUtils.degToRad(15)) * a),
        102
      );
      const half = cam.position.z * Math.tan(THREE.MathUtils.degToRad(15));
      spread = Math.min(half * a * 0.62, 30);
      low = -half * 0.68;
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    const start = performance.now();
    const ease = (t: number) => 1 - Math.pow(1 - THREE.MathUtils.clamp(t, 0, 1), 4);
    gl.setAnimationLoop((now) => {
      const t = calm ? 10 : (now - start) / 1000;
      sets.forEach(({ mesh, parts }) => {
        parts.forEach((p, i) => {
          const k = ease((t - p.delay) / 2.4);
          dummy.position.lerpVectors(p.from, p.to, k);
          dummy.position.z += Math.sin(t * 2 + p.to.x * 0.25) * 0.35 * k;
          dummy.rotation.set(
            (1 - k) * p.spin,
            (1 - k) * p.spin + Math.sin(t * 1.5 + i) * 0.25,
            p.tilt + (1 - k) * p.spin
          );
          dummy.scale.setScalar(0.85);
          dummy.updateMatrix();
          mesh.setMatrixAt(i, dummy.matrix);
        });
        mesh.instanceMatrix.needsUpdate = true;
      });
      machines.forEach((m, i) => {
        const k = ease((t - 3.0 - i * 0.25) / 1.4);
        const s = Math.min(spread / 24, 1) * k;
        m.scale.setScalar(s);
        m.position.set(
          (i - 1) * spread * (1 + (1 - k) * 3),
          low - (i === 1 ? 0.5 : 0),
          0
        );
        m.rotation.y = Math.sin(t * 0.7 + i * 2) * 0.45;
      });
      gl.render(scene, cam);
    });

    const s = setTimeout(() => setShowSubtitle(true), 2400);
    const a = setTimeout(() => setLeaving(true), duration);
    const b = setTimeout(() => done.current?.(), duration + 700);
    return () => {
      clearTimeout(s);
      clearTimeout(a);
      clearTimeout(b);
      gl.setAnimationLoop(null);
      ro.disconnect();
      pm.dispose();
      gl.dispose();
      gl.domElement.remove();
    };
  }, [name, duration]);

  return (
    <div
      role="status"
      aria-label={`Loading ${name} Physiotherapy and Rehabilitation`}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "#fff",
        opacity: leaving ? 0 : 1,
        transition: "opacity .7s",
      }}
    >
      <div ref={host} style={{ width: "100%", height: "100%" }} />
      <p
        style={{
          position: "absolute",
          top: "60%",
          left: 0,
          right: 0,
          textAlign: "center",
          margin: 0,
          padding: "0 16px",
          font: "800 clamp(18px,2.8vw,38px) Sora,Arial,sans-serif",
          letterSpacing: ".2em",
          color: "#12129a",
          opacity: showSubtitle ? 1 : 0,
          transform: showSubtitle ? "translateY(0)" : "translateY(10px)",
          transition: "opacity .6s ease, transform .6s ease",
        }}
      >
        PHYSIOTHERAPY &amp; REHABILITATION
      </p>
    </div>
  );
}
