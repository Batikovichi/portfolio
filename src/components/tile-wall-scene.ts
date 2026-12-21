import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { TIMELINE } from "@/components/tile-wall-timeline";

/*
 * The tiled wall. One scroll value (0..1) drives everything:
 *   lay    glazed tiles fly in and get pressed into the adhesive, a little crooked
 *   level  a red laser line sweeps down and every tile it passes straightens
 *   flip   the tiles turn over in a diagonal wave and together show a real demo site, three times
 * Nothing here is time-based except the short entrance and the hover of tiles still in the air.
 */

const GAP = 0.026;
const DEPTH = 0.12;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const span = (p: number, [a, b]: readonly [number, number]) => clamp((p - a) / (b - a));
const smooth = (t: number) => t * t * (3 - 2 * t);
const outCubic = (t: number) => 1 - (1 - t) ** 3;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Deterministic pseudo-random numbers, so the wall looks the same on every visit. */
const rnd = (i: number, k: number) => {
  const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/** Adhesive combed with a notched trowel: the ridges a tiler leaves before pressing tiles in. */
function adhesiveTexture(cols: number, rows: number) {
  const c = document.createElement("canvas");
  const k = 96;
  c.width = cols * k;
  c.height = rows * k;
  const g = c.getContext("2d")!;
  g.fillStyle = "#a9aeaa";
  g.fillRect(0, 0, c.width, c.height);
  for (let y = 0; y < c.height; y += 8) {
    for (let x = 0; x < c.width; x += 6) {
      const wave = Math.sin(x / 90 + Math.floor(y / k) * 1.7) * 5;
      const l = 158 + rnd(x + y * 3, 1) * 16;
      g.fillStyle = `rgb(${l},${l + 4},${l + 1})`;
      g.fillRect(x, y + wave, 7, 4);
      g.fillStyle = `rgba(70,80,74,.34)`;
      g.fillRect(x, y + wave + 4, 7, 2);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Soft bumps: hand-made glaze is never flat, and that is what makes reflections look real. */
function glazeBump() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  g.fillStyle = "#808080";
  g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 46; i++) {
    const x = rnd(i, 2) * 128;
    const y = rnd(i, 3) * 128;
    const r = 14 + rnd(i, 4) * 34;
    const v = rnd(i, 5) > 0.5 ? 255 : 0;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, `rgba(${v},${v},${v},.22)`);
    gr.addColorStop(1, `rgba(${v},${v},${v},0)`);
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
  }
  return new THREE.CanvasTexture(c);
}

type Tile = { group: THREE.Group; front: THREE.Mesh; back: THREE.Mesh; x: number; y: number; order: number; wave: number; air: THREE.Vector3; spin: THREE.Vector3; tilt: THREE.Vector3; seed: number };

export type WallOptions = { canvas: HTMLCanvasElement; images: { desktop: string; mobile: string }[]; onReady: () => void };

export function createWall({ canvas, images, onReady }: WallOptions) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.03);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.7;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);
  camera.position.z = 16;

  const sun = new THREE.DirectionalLight("#fff6e6", 2.6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 });
  scene.add(sun, sun.target);

  const wall = new THREE.Group();
  scene.add(wall);

  const bump = glazeBump();
  const box = new RoundedBoxGeometry(1 - GAP, 1 - GAP, DEPTH, 3, 0.022);
  const face = 1 - GAP - 0.008;
  const loader = new THREE.TextureLoader();
  const disposables: { dispose(): void }[] = [bump, box, env, pmrem];

  let tiles: Tile[] = [];
  let mats: THREE.MeshPhysicalMaterial[] = [];
  let built: { dispose(): void }[] = [];
  let portrait: boolean | null = null;
  let cols = 8;
  let rows = 5;
  let laid0 = 0;
  let laser: THREE.Group | null = null;
  let laserMat: THREE.MeshBasicMaterial | null = null;
  let glowMat: THREE.MeshBasicMaterial | null = null;
  let generation = 0;

  function build(isPortrait: boolean) {
    portrait = isPortrait;
    const gen = ++generation;
    wall.clear();
    built.forEach((d) => d.dispose());
    built = [];
    tiles = [];
    cols = isPortrait ? 5 : 8;
    rows = isPortrait ? 8 : 5;

    const adhesive = adhesiveTexture(cols, rows);
    const bedGeo = new THREE.PlaneGeometry(cols, rows);
    const bedMat = new THREE.MeshStandardMaterial({ map: adhesive, bumpMap: adhesive, bumpScale: 2, roughness: 0.95 });
    const bed = new THREE.Mesh(bedGeo, bedMat);
    bed.position.z = -DEPTH / 2 - 0.01;
    bed.receiveShadow = true;
    // The plaster itself is the page background; this plane only catches shadows.
    const plasterGeo = new THREE.PlaneGeometry(60, 60);
    const plasterMat = new THREE.ShadowMaterial({ opacity: 0.2, color: "#0c2a20" });
    const plaster = new THREE.Mesh(plasterGeo, plasterMat);
    plaster.position.z = -DEPTH / 2 - 0.02;
    plaster.receiveShadow = true;
    wall.add(plaster, bed);
    built.push(adhesive, bedGeo, bedMat, plasterGeo, plasterMat);

    mats = images.map(() => new THREE.MeshPhysicalMaterial({ color: "#000", emissive: "#fff", emissiveIntensity: 1, roughness: 0.4, specularIntensity: 0.12, toneMapped: false }));
    built.push(...mats);
    let pending = images.length;
    images.forEach((im, i) => {
      loader.load(
        isPortrait ? im.mobile : im.desktop,
        (t) => {
          if (gen !== generation) return t.dispose();
          t.colorSpace = THREE.SRGBColorSpace;
          t.anisotropy = 8;
          mats[i].emissiveMap = t;
          mats[i].needsUpdate = true;
          built.push(t);
          if (--pending === 0) onReady();
        },
        undefined,
        () => --pending === 0 && onReady(),
      );
    });

    const n = cols * rows;
    laid0 = Math.round(n * (isPortrait ? 0.5 : 0.55));
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        const x = c - (cols - 1) / 2;
        const y = r - (rows - 1) / 2;
        const glaze = new THREE.MeshStandardMaterial({
          color: new THREE.Color().setHSL(0.435 + (rnd(i, 6) - 0.5) * 0.035, 0.66 + rnd(i, 7) * 0.2, 0.05 + rnd(i, 8) * 0.055),
          roughness: 0.13 + rnd(i, 9) * 0.1,
          bumpMap: bump,
          bumpScale: 3.2,
          envMapIntensity: 0.95,
        });
        const group = new THREE.Group();
        const body = new THREE.Mesh(box, glaze);
        body.castShadow = true;
        body.receiveShadow = true;
        // Two picture faces, each showing this tile's slice of a screenshot.
        const slice = (flip: boolean) => {
          const g = new THREE.PlaneGeometry(face, face);
          const uv = g.attributes.uv as THREE.BufferAttribute;
          for (let k = 0; k < uv.count; k++) uv.setXY(k, (c + uv.getX(k)) / cols, (r + uv.getY(k)) / rows);
          if (flip) g.rotateY(Math.PI);
          built.push(g);
          return g;
        };
        const front = new THREE.Mesh(slice(false), mats[1]);
        front.position.z = DEPTH / 2 + 0.002;
        const back = new THREE.Mesh(slice(true), mats[0]);
        back.position.z = -DEPTH / 2 - 0.002;
        group.add(body, front, back);
        wall.add(group);
        built.push(glaze);
        tiles.push({
          group, front, back, x, y,
          // Laid from the bottom row up, in a stepped diagonal, the way a tiler works from a corner.
          order: r * cols + c * 1.0 + r * -cols * 0.35 + c * 0.9 + rnd(i, 10) * 0.6,
          wave: (c / (cols - 1) + (rows - 1 - r) / (rows - 1)) / 2,
          air: isPortrait
            ? new THREE.Vector3((rnd(i, 11) - 0.35) * 2.4, -1.2 - rnd(i, 12) * 3.2, 1.4 + rnd(i, 13) * 2.4) // from below, clear of the copy above
            : new THREE.Vector3(1 + rnd(i, 11) * 3, 0.3 + rnd(i, 12) * 1.9, 2 + rnd(i, 13) * 3.6),
          spin: new THREE.Vector3((rnd(i, 14) - 0.5) * 2.6, (rnd(i, 15) - 0.5) * 2.6, (rnd(i, 16) - 0.5) * 1.8),
          tilt: new THREE.Vector3((rnd(i, 17) - 0.5) * 0.1, (rnd(i, 18) - 0.5) * 0.1, (rnd(i, 19) - 0.5) * 0.07),
          seed: rnd(i, 20) * 6.28,
        });
      }
    }
    // Turn the stepped order into a clean 0..n-1 rank.
    [...tiles].sort((a, b) => a.order - b.order).forEach((t, i) => (t.order = i));

    laser = new THREE.Group();
    const lineGeo = new THREE.PlaneGeometry(cols + 1.4, 0.022);
    const glowGeo = new THREE.PlaneGeometry(cols + 1.4, 0.34);
    laserMat = new THREE.MeshBasicMaterial({ color: "#ff2b1c", transparent: true, toneMapped: false, depthWrite: false });
    const gc = document.createElement("canvas");
    gc.width = 4;
    gc.height = 64;
    const gg = gc.getContext("2d")!;
    const grad = gg.createLinearGradient(0, 0, 0, 64);
    grad.addColorStop(0, "rgba(255,43,28,0)");
    grad.addColorStop(0.5, "rgba(255,43,28,.55)");
    grad.addColorStop(1, "rgba(255,43,28,0)");
    gg.fillStyle = grad;
    gg.fillRect(0, 0, 4, 64);
    const glowTex = new THREE.CanvasTexture(gc);
    glowMat = new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, toneMapped: false, depthWrite: false });
    laser.add(new THREE.Mesh(glowGeo, glowMat), new THREE.Mesh(lineGeo, laserMat));
    laser.position.z = 0.2;
    wall.add(laser);
    built.push(lineGeo, glowGeo, laserMat, glowMat, glowTex);
  }

  const view = { w: 1, h: 1, unit: 1 };
  function resize(w: number, h: number) {
    view.w = w;
    view.h = h;
    const isPortrait = w < 860 && h > w;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, isPortrait ? 2 : 1.75));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    view.unit = (2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z) / h; // world units per CSS px
    if (isPortrait !== portrait) build(isPortrait);
  }

  /** p: scroll 0..1. intro: entrance 0..1. time: seconds. mx,my: pointer -1..1. */
  function render(p: number, intro: number, time: number, mx: number, my: number) {
    const lay = span(p, TIMELINE.lay);
    const level = span(p, TIMELINE.level);
    const face1 = smooth(clamp(p / TIMELINE.level[0]));
    const rise = portrait ? smooth(clamp(p / 0.075)) : face1; // on a phone the wall clears the caption first

    // Framing. Desktop: copy on the left, wall on the right. Phone: wall above, copy below.
    const { w, h, unit } = view;
    let sx: number, sy: number, cx: number, cy: number;
    if (portrait) {
      const top = 64;
      const area = h * 0.6;
      sx = Math.min((w * 0.86) / cols, (area - 12) / rows);
      sy = sx * 1.12;
      cx = 0;
      cy = lerp(-(h * 0.32), h / 2 - top - 8 - (sx * rows) / 2, rise);
    } else {
      sx = Math.min((w * 0.56) / cols, (h - 200) / rows);
      sy = sx * 1.1;
      cx = lerp(w * 0.225, w / 2 - (sx * cols) / 2 - Math.max(28, (w - 1360) / 2), face1);
      cy = lerp(-h * 0.03, -20, face1);
    }
    const s = lerp(sy, sx, rise) * unit;
    wall.scale.setScalar(s);
    wall.position.set(cx * unit, cy * unit, 0);
    wall.rotation.set(lerp(portrait ? -0.2 : -0.1, 0, face1) + my * 0.025, lerp(portrait ? -0.3 : -0.5, 0, face1) + mx * 0.045, lerp(0.02, 0, face1));
    sun.position.set(-5 + mx * 4, 8 - my * 2, 11);

    const n = tiles.length;
    const laserY = lerp(rows / 2 + 0.7, -rows / 2 - 0.7, level);
    for (const t of tiles) {
      const first = t.order < laid0;
      const k = first
        ? clamp(intro * 2.4 - (t.order / laid0) * 1.4)
        : clamp((lay - ((t.order - laid0) / (n - laid0)) * 0.72) / 0.28);
      const e = outCubic(k);
      // Tiles further back in the queue wait further away, so only the next few hang in front of the wall.
      const queue = first ? 0 : Math.max(0, ((t.order - laid0) / (n - laid0)) * 0.72 - lay) * 11;
      const off = 1 - e;
      const float = off > 0.02 ? Math.sin(time * 0.9 + t.seed) * 0.1 * off : 0;
      const straight = smooth(clamp((t.y + 0.5 - laserY) / 0.9)) * (level > 0 ? 1 : 0);
      const crook = (1 - straight) * e;

      let turn = 0;
      let lift = 0;
      let done = 0;
      TIMELINE.flips.forEach((range) => {
        const f = smooth(clamp((span(p, range) * 1.65 - t.wave * 0.65) / 1));
        turn += f;
        lift += Math.sin(f * Math.PI);
        if (f >= 1) done++;
      });
      // A face is swapped only while it points at the wall, so the change is never seen.
      t.front.visible = turn >= 1;
      if (t.front.visible) t.front.material = mats[1];
      t.back.visible = turn > 0;
      t.back.material = done >= 2 ? mats[2] : mats[0];

      t.group.position.set(t.x + t.air.x * off + (portrait ? 0 : queue), t.y + t.air.y * off + float + (portrait ? -queue : queue * 0.35), t.air.z * off + lift * 0.75 + crook * 0.015);
      t.group.rotation.set(t.spin.x * off + t.tilt.x * crook, t.spin.y * off + t.tilt.y * crook + turn * Math.PI, t.spin.z * off + t.tilt.z * crook);
      t.group.visible = !(first && k <= 0);
    }

    if (laser && laserMat && glowMat) {
      const on = level > 0 && level < 1;
      laser.visible = on;
      laser.position.y = laserY;
      laserMat.opacity = Math.min(1, Math.sin(level * Math.PI) * 4);
      glowMat.opacity = laserMat.opacity;
    }
    renderer.render(scene, camera);
  }

  function dispose() {
    generation++;
    built.forEach((d) => d.dispose());
    disposables.forEach((d) => d.dispose());
    renderer.dispose();
  }

  return { resize, render, dispose, hasFloating: (p: number) => span(p, TIMELINE.lay) < 1 };
}
