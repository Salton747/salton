"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { asset } from "@/lib/env";
import { ScrollTrigger, gsap, prefersReduced } from "@/lib/motion";

type Kind = "laptop" | "phone" | "panel";
type Dev = { slug: string; name: string; kind: Kind; tex: string; u: number; z: number; lift: number; s: number; mobile?: boolean };

/**
 * Os projetos ficam sobre a trajetória do salto — a mesma curva da abertura —
 * que termina no ponto laranja do logotipo.
 */
const DEVICES: Dev[] = [
  { slug: "helitcar", name: "HelitCar", kind: "phone", tex: "work/helitcar/m-hero.webp", u: 0.19, z: 0.6, lift: 0.05, s: 0.6, mobile: true },
  { slug: "cotador-franca", name: "Cotador França", kind: "panel", tex: "work/cotador-franca/hero.webp", u: 0.32, z: -1.4, lift: 0.25, s: 0.6 },
  { slug: "nexa", name: "NEXA", kind: "laptop", tex: "work/nexa/hero.webp", u: 0.45, z: -0.4, lift: 0.15, s: 0.6, mobile: true },
  { slug: "franca-360", name: "França 360", kind: "phone", tex: "work/franca-360/m-hero.webp", u: 0.58, z: 0.9, lift: -0.05, s: 0.6, mobile: true },
  { slug: "atelie-77", name: "ATELIÊ 77", kind: "panel", tex: "work/atelie-77/hero.webp", u: 0.71, z: -1.6, lift: 0.3, s: 0.58 },
  { slug: "zapconnect", name: "ZapConnect", kind: "phone", tex: "work/zapconnect/m-hero.webp", u: 0.83, z: 0.2, lift: 0.18, s: 0.55, mobile: true },
];

function roundedMask(w: number, h: number, r: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  g.fillStyle = "#000";
  g.fillRect(0, 0, w, h);
  g.fillStyle = "#fff";
  g.beginPath();
  g.roundRect(0, 0, w, h, r);
  g.fill();
  return new THREE.CanvasTexture(c);
}

export default function Scene({
  onOpen,
  onHover,
  play,
  anchor,
}: {
  onOpen: (slug: string) => void;
  onHover?: (name: string | null) => void;
  play: boolean;
  /** Elemento do ponto do logotipo, onde a trajetória termina. */
  anchor: () => HTMLElement | null;
}) {
  const host = useRef<HTMLDivElement>(null);
  const startRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (play) startRef.current?.();
  }, [play]);

  useEffect(() => {
    const el = host.current!;
    const reduced = prefersReduced();
    const mobile = window.matchMedia("(max-width: 820px)").matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      el.classList.add("no-webgl");
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.95;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 0, 10);
    const world = new THREE.Group();
    scene.add(world);
    const key = new THREE.DirectionalLight(0xffffff, 1.4);
    key.position.set(-4, 6, 6);
    scene.add(key);
    const rim = new THREE.PointLight(0x2f3bff, 14, 12);
    rim.position.set(3, 2, -3);
    scene.add(rim);

    // materiais
    const loader = new THREE.TextureLoader();
    const shell = new THREE.MeshStandardMaterial({ color: 0x18181b, metalness: 0.7, roughness: 0.32 });
    const alu = new THREE.MeshStandardMaterial({ color: 0xc8c8cc, metalness: 0.85, roughness: 0.28 });
    const pale = new THREE.MeshStandardMaterial({ color: 0xe9e8e4, metalness: 0.1, roughness: 0.5 });
    const phoneMask = roundedMask(256, 540, 34);
    const panelMask = roundedMask(512, 320, 10);
    const screenMat = (src: string, mask?: THREE.Texture) => {
      const m = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, transparent: !!mask });
      if (mask) m.alphaMap = mask;
      loader.load(asset(src), (t) => {
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 8;
        m.map = t;
        m.needsUpdate = true;
        if (reduced) requestAnimationFrame(() => render());
      });
      return m;
    };
    const build = (kind: Kind, tex: string) => {
      const g = new THREE.Group();
      if (kind === "laptop") {
        const lid = new THREE.Group();
        lid.add(new THREE.Mesh(new RoundedBoxGeometry(3.2, 2.06, 0.06, 3, 0.05), shell));
        const sc = new THREE.Mesh(new THREE.PlaneGeometry(3.06, 1.91), screenMat(tex));
        sc.position.z = 0.032;
        lid.add(sc);
        lid.position.y = 1.03;
        const pivot = new THREE.Group();
        pivot.add(lid);
        pivot.rotation.x = -0.16;
        g.add(pivot);
        const base = new THREE.Mesh(new RoundedBoxGeometry(3.34, 0.07, 2.2, 3, 0.03), alu);
        base.position.set(0, -0.035, 1.1);
        g.add(base);
        const inner = new THREE.Group();
        inner.add(g);
        g.position.y = -0.9;
        return inner;
      }
      if (kind === "phone") {
        g.add(new THREE.Mesh(new RoundedBoxGeometry(0.98, 2.04, 0.09, 4, 0.13), shell));
        const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.94), screenMat(tex, phoneMask));
        sc.position.z = 0.047;
        g.add(sc);
        return g;
      }
      g.add(new THREE.Mesh(new RoundedBoxGeometry(2.7, 1.74, 0.05, 3, 0.04), pale));
      const sc = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.625), screenMat(tex, panelMask));
      sc.position.z = 0.027;
      g.add(sc);
      return g;
    };

    const items = DEVICES.filter((d) => !mobile || d.mobile).map((d, i) => {
      const wrap = new THREE.Group();
      wrap.add(build(d.kind, d.tex));
      wrap.userData.slug = d.slug;
      world.add(wrap);
      return { d, wrap, phase: i * 1.37, pos: new THREE.Vector3(), enter: reduced ? 1 : 0, hover: 0 };
    });

    // trajetória (curva) em tubo fino laranja
    const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3());
    const tubeMat = new THREE.MeshBasicMaterial({ color: 0xff5a1f, transparent: true, opacity: 0.85, toneMapped: false });
    let tube: THREE.Mesh | null = null;
    const draw = { range: reduced ? 1 : 0 };

    // ponto da tela → plano z=0
    const toWorld = (x: number, y: number) => {
      const r = el.getBoundingClientRect();
      const ndc = new THREE.Vector3(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1, 0.5).unproject(camera);
      const dir = ndc.sub(camera.position).normalize();
      return camera.position.clone().add(dir.multiplyScalar(-camera.position.z / dir.z));
    };

    let w = 1, h = 1;
    const layout = () => {
      w = el.clientWidth;
      h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const r = el.getBoundingClientRect();
      const dot = anchor()?.getBoundingClientRect();
      const end = dot && dot.width ? toWorld(dot.left + dot.width / 2, dot.top + dot.height / 2) : toWorld(r.left + w * 0.72, r.top + h * 0.7);
      const start = toWorld(r.left - w * 0.06, r.top + h * (mobile ? 0.62 : 0.7));
      const top = toWorld(r.left + w * 0.36, r.top + h * (mobile ? 0.02 : -0.08));
      curve.v0.copy(start);
      curve.v1.set(top.x, top.y, -0.5);
      curve.v2.copy(end);
      tube?.geometry.dispose();
      if (tube) world.remove(tube);
      tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 160, 0.008, 8, false), tubeMat);
      tube.geometry.setDrawRange(0, Math.floor(tube.geometry.index!.count * draw.range));
      world.add(tube);
      const scale = mobile ? 0.62 : Math.min(1.1, Math.max(0.7, w / 1440));
      items.forEach((it) => {
        const p = curve.getPoint(it.d.u);
        it.pos.set(p.x, p.y + it.d.lift, it.d.z);
        it.wrap.scale.setScalar(it.d.s * scale);
        const tan = curve.getTangent(it.d.u);
        it.wrap.userData.tilt = Math.atan2(tan.y, tan.x) * 0.25;
      });
      if (reduced) render();
    };
    const ro = new ResizeObserver(() => requestAnimationFrame(layout));
    ro.observe(el);
    (document.fonts?.ready ?? Promise.resolve()).then(() => requestAnimationFrame(layout));

    // entrada: o traço é desenhado e os projetos chegam um a um
    startRef.current = () => {
      if (reduced) return;
      gsap.to(draw, {
        range: 1,
        duration: 1.6,
        ease: "power2.inOut",
        delay: 0.2,
        onUpdate: () => tube && tube.geometry.setDrawRange(0, Math.floor(tube.geometry.index!.count * draw.range)),
      });
      items.forEach((it, i) => gsap.to(it, { enter: 1, duration: 1.6, delay: 0.45 + i * 0.12, ease: "expo.out" }));
    };

    let scrollP = 0;
    const st = ScrollTrigger.create({ trigger: el.closest(".hero"), start: "top top", end: "bottom top", onUpdate: (s) => (scrollP = s.progress) });

    const look = { x: 0, y: 0 };
    let hovered: string | null = null;
    const ray = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      look.x = mouse.x;
      look.y = mouse.y;
      ray.setFromCamera(mouse, camera);
      const hit = ray.intersectObjects(items.map((i) => i.wrap), true)[0];
      let o: THREE.Object3D | null = hit?.object ?? null;
      while (o && !o.userData.slug) o = o.parent;
      const next = (o?.userData.slug as string) ?? null;
      if (next !== hovered) {
        hovered = next;
        const it = items.find((i) => i.d.slug === next);
        onHover?.(it ? it.d.name : null);
        const t = el.closest(".hero") as HTMLElement;
        if (it) {
          t.setAttribute("data-cursor", "view");
          t.setAttribute("data-cursor-label", it.d.name);
          t.style.cursor = "pointer";
        } else {
          t.removeAttribute("data-cursor");
          t.style.cursor = "";
        }
      }
    };
    const onLeave = () => {
      look.x = look.y = 0;
      hovered = null;
      onHover?.(null);
    };
    const onClick = (e: MouseEvent) => {
      if (hovered && !(e.target as HTMLElement).closest("button, a")) onOpen(hovered);
    };
    const zone = el.closest(".hero") as HTMLElement;
    zone.addEventListener("pointermove", onMove);
    zone.addEventListener("pointerleave", onLeave);
    zone.addEventListener("click", onClick);

    const t0 = performance.now();
    const render = () => {
      const t = (performance.now() - t0) / 1000;
      const sp = scrollP;
      camera.position.set(look.x * 0.5 + Math.sin(sp * 0.8) * 2, look.y * 0.3 - sp * 0.8, 10 - sp * 3);
      camera.lookAt(0, -sp * 0.6, 0);
      items.forEach((it) => {
        const k = it.d.slug === hovered ? 1 : 0;
        it.hover += (k - it.hover) * 0.12;
        const e = it.enter;
        const from = curve.v0;
        it.wrap.position.set(
          from.x + (it.pos.x - from.x) * e,
          from.y + (it.pos.y - from.y) * e + (reduced ? 0 : Math.sin(t * 0.8 + it.phase) * 0.06),
          it.pos.z * (1 + sp * 0.9) + it.hover * 0.9 + sp * (it.d.z > 0 ? 1.6 : -0.8)
        );
        it.wrap.rotation.set(0.05 + (reduced ? 0 : Math.sin(t * 0.6 + it.phase) * 0.04), -look.x * 0.12 + (it.pos.x < 0 ? 0.28 : -0.28), it.wrap.userData.tilt ?? 0);
        it.wrap.visible = e > 0.01;
      });
      renderer.render(scene, camera);
    };

    let raf = 0;
    let visible = true;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (visible) render();
    };
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    if (!reduced) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      st.kill();
      zone.removeEventListener("pointermove", onMove);
      zone.removeEventListener("pointerleave", onLeave);
      zone.removeEventListener("click", onClick);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
        mats.forEach((mm) => {
          (mm as THREE.MeshBasicMaterial).map?.dispose();
          mm.dispose();
        });
      });
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div className="scene" ref={host} aria-hidden="true" />;
}
