/**
 * HeroParticles.tsx — Photorealistic Dandelion Overlay
 * =====================================================
 * Three.js-powered cinematic dandelion effect for the Hero section.
 *
 * Architecture:
 *  • DandelionPlant   – Complete stem + seed-head drawn procedurally on canvas
 *  • SeedParticle     – Individual fluff sprites released from seed-heads
 *  • SimplexNoise     – Inline 2-D simplex noise for organic wind
 *  • DepthLayer       – Parallax scale/opacity/blur bucketed by Z-depth
 *
 * The canvas is transparent and pointer-events-none so it never blocks
 * hero CTA buttons or text selection.
 */

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

// ─── Inline Simplex Noise (no extra dependency) ───────────────────────────────
// Adapted from Stefan Gustavson's public-domain implementation.
const _perm = new Uint8Array(512);
const _grad3: [number, number, number][] = [
  [1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],
  [1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],
  [0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1],
];
(function seedPerm() {
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  for (let i = 0; i < 512; i++) _perm[i] = p[i & 255];
})();

function dot2(g: [number, number, number], x: number, y: number) {
  return g[0] * x + g[1] * y;
}
function simplex2(xin: number, yin: number): number {
  const F2 = 0.5 * (Math.sqrt(3) - 1);
  const G2 = (3 - Math.sqrt(3)) / 6;
  const s = (xin + yin) * F2;
  const i = Math.floor(xin + s);
  const j = Math.floor(yin + s);
  const t = (i + j) * G2;
  const X0 = i - t; const Y0 = j - t;
  const x0 = xin - X0; const y0 = yin - Y0;
  const i1 = x0 > y0 ? 1 : 0; const j1 = x0 > y0 ? 0 : 1;
  const x1 = x0 - i1 + G2; const y1 = y0 - j1 + G2;
  const x2 = x0 - 1 + 2 * G2; const y2 = y0 - 1 + 2 * G2;
  const ii = i & 255; const jj = j & 255;
  const gi0 = _perm[ii + _perm[jj]] % 12;
  const gi1 = _perm[ii + i1 + _perm[jj + j1]] % 12;
  const gi2 = _perm[ii + 1 + _perm[jj + 1]] % 12;
  let n0 = 0, n1 = 0, n2 = 0;
  let t0 = 0.5 - x0*x0 - y0*y0;
  if (t0 >= 0) { t0 *= t0; n0 = t0*t0*dot2(_grad3[gi0], x0, y0); }
  let t1 = 0.5 - x1*x1 - y1*y1;
  if (t1 >= 0) { t1 *= t1; n1 = t1*t1*dot2(_grad3[gi1], x1, y1); }
  let t2 = 0.5 - x2*x2 - y2*y2;
  if (t2 >= 0) { t2 *= t2; n2 = t2*t2*dot2(_grad3[gi2], x2, y2); }
  return 70 * (n0 + n1 + n2); // returns [-1, 1]
}

// ─── Texture Factories ────────────────────────────────────────────────────────

/** Single floating seed (pappus / fluff unit). */
function createFluffTexture(): THREE.CanvasTexture {
  const size = 128;
  const cv = document.createElement('canvas');
  cv.width = cv.height = size;
  const ctx = cv.getContext('2d')!;
  const cx = size / 2, cy = size / 2;

  // Outer soft halo
  const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, 54);
  halo.addColorStop(0, 'rgba(255,248,230,0.08)');
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, size, size);

  // Radial fibres (pappus bristles)
  const numFibres = 18;
  for (let i = 0; i < numFibres; i++) {
    const angle = (i / numFibres) * Math.PI * 2;
    const cos = Math.cos(angle); const sin = Math.sin(angle);

    // Main stalk
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + cos * 38, cy + sin * 38);
    ctx.strokeStyle = 'rgba(245,235,210,0.55)';
    ctx.lineWidth = 0.9;
    ctx.stroke();

    // Sub-branches (feathery look)
    for (let b = 0; b < 3; b++) {
      const t = 0.45 + b * 0.18;
      const bx = cx + cos * 38 * t;
      const by = cy + sin * 38 * t;
      const side = (b % 2 === 0 ? 1 : -1) * 0.35;
      const bLen = 10 - b * 2;
      const bAngle = angle + side;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + Math.cos(bAngle) * bLen, by + Math.sin(bAngle) * bLen);
      ctx.strokeStyle = 'rgba(240,230,200,0.35)';
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }

    // Tip droplet
    const tx = cx + cos * 40; const ty = cy + sin * 40;
    const tipG = ctx.createRadialGradient(tx, ty, 0, tx, ty, 5);
    tipG.addColorStop(0, 'rgba(255,255,255,0.9)');
    tipG.addColorStop(0.4, 'rgba(212,175,55,0.6)');
    tipG.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = tipG;
    ctx.beginPath(); ctx.arc(tx, ty, 5, 0, Math.PI * 2); ctx.fill();
  }

  // Central seed body
  const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, 7);
  core.addColorStop(0, 'rgba(255,240,190,1)');
  core.addColorStop(0.5, 'rgba(212,175,55,0.9)');
  core.addColorStop(1, 'rgba(180,140,30,0)');
  ctx.fillStyle = core;
  ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();

  return new THREE.CanvasTexture(cv);
}

/**
 * Draws a single dandelion plant (stem + leaf + seed head) onto a canvas
 * and returns a THREE.CanvasTexture.  The anchor point is bottom-centre.
 */
function createDandelionPlantTexture(
  stemHeight: number,
  headRadius: number,
  density: number
): THREE.CanvasTexture {
  const w = Math.max(headRadius * 3, 90);
  const h = stemHeight + headRadius * 2 + 10;
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  const ctx = cv.getContext('2d')!;

  const cx = w / 2;
  const stemBase = h - 2;
  const stemTop  = headRadius * 1.4 + headRadius;

  // Stem
  const stemGrad = ctx.createLinearGradient(cx - 2, stemBase, cx + 2, stemTop);
  stemGrad.addColorStop(0, 'rgba(80,100,60,0.9)');
  stemGrad.addColorStop(0.5, 'rgba(110,130,70,0.85)');
  stemGrad.addColorStop(1, 'rgba(140,160,80,0.7)');
  ctx.strokeStyle = stemGrad;
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, stemBase);
  ctx.bezierCurveTo(
    cx + 4, stemBase - stemHeight * 0.3,
    cx - 6, stemBase - stemHeight * 0.6,
    cx, stemTop
  );
  ctx.stroke();

  // Small leaf
  const leafY = stemBase - stemHeight * 0.45;
  ctx.save();
  ctx.translate(cx, leafY);
  ctx.rotate(-0.5);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-12, -8, -22, -4, -26, 4);
  ctx.bezierCurveTo(-22, 6, -12, 2, 0, 0);
  ctx.fillStyle = 'rgba(90,120,55,0.6)';
  ctx.fill();
  ctx.restore();

  // Seed globe
  const hy = stemTop - headRadius;

  // Receptacle glow
  const receptacle = ctx.createRadialGradient(cx, hy, 0, cx, hy, headRadius * 0.35);
  receptacle.addColorStop(0, 'rgba(255,220,140,0.9)');
  receptacle.addColorStop(0.6, 'rgba(200,165,60,0.5)');
  receptacle.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = receptacle;
  ctx.beginPath(); ctx.arc(cx, hy, headRadius * 0.35, 0, Math.PI * 2); ctx.fill();

  // Pappus spokes
  for (let i = 0; i < density; i++) {
    const angle = (i / density) * Math.PI * 2;
    const cos = Math.cos(angle); const sin = Math.sin(angle);
    const ex = cx + cos * headRadius;
    const ey = hy + sin * headRadius;

    const alpha = 0.35 + 0.45 * Math.abs(cos);
    ctx.beginPath();
    ctx.moveTo(cx + cos * headRadius * 0.3, hy + sin * headRadius * 0.3);
    ctx.lineTo(ex, ey);
    ctx.strokeStyle = `rgba(235,225,200,${alpha.toFixed(2)})`;
    ctx.lineWidth = 0.9;
    ctx.stroke();

    for (let b = 1; b <= 3; b++) {
      const bt = 0.4 + b * 0.15;
      const bx = cx + cos * headRadius * bt;
      const by = hy + sin * headRadius * bt;
      const sideAngle = angle + (b % 2 === 0 ? 0.4 : -0.4);
      const brLen = 7 - b;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + Math.cos(sideAngle) * brLen, by + Math.sin(sideAngle) * brLen);
      ctx.strokeStyle = `rgba(225,215,190,${(alpha * 0.6).toFixed(2)})`;
      ctx.lineWidth = 0.4;
      ctx.stroke();
    }

    const tipG = ctx.createRadialGradient(ex, ey, 0, ex, ey, 4.5);
    tipG.addColorStop(0, 'rgba(255,255,255,0.95)');
    tipG.addColorStop(0.4, 'rgba(220,185,70,0.6)');
    tipG.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = tipG;
    ctx.beginPath(); ctx.arc(ex, ey, 4.5, 0, Math.PI * 2); ctx.fill();
  }

  // Globe atmospheric glow
  const glow = ctx.createRadialGradient(cx, hy, headRadius * 0.6, cx, hy, headRadius * 1.35);
  glow.addColorStop(0, 'rgba(255,235,160,0.12)');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(cx, hy, headRadius * 1.35, 0, Math.PI * 2); ctx.fill();

  return new THREE.CanvasTexture(cv);
}

// ─── Data Types ───────────────────────────────────────────────────────────────

interface PlantData {
  xNorm: number;
  depth: number;
  stemHeight: number;
  headRadius: number;
  noiseOffset: number;
  mesh: THREE.Mesh;
  seedsLeft: number;
  seedsTotal: number;
  nextRelease: number;
}

interface SeedData {
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  depth: number;
  phaseX: number;
  phaseY: number;
  freq: number;
  rotSpeed: number;
  age: number;
  lifetime: number;
}

// ─── Main Component ───────────────────────────────────────────────────────────

export const HeroParticles: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // ── Renderer ──────────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // ── Scene & Camera ────────────────────────────────────────────────────────
    const scene = new THREE.Scene();
    const W = container.clientWidth;
    const H = container.clientHeight;
    // Orthographic 1:1 pixel mapping
    const cam = new THREE.OrthographicCamera(0, W, 0, H, -500, 500);
    cam.position.z = 100;

    // ── Textures ──────────────────────────────────────────────────────────────
    const fluffTexture = createFluffTexture();
    const plantTextures: THREE.CanvasTexture[] = [
      createDandelionPlantTexture(200, 42, 28),
      createDandelionPlantTexture(155, 34, 22),
      createDandelionPlantTexture(110, 26, 16),
    ];

    // ── Plants ────────────────────────────────────────────────────────────────
    const isMobile = W < 768;
    const plantCount = isMobile ? 5 : 9;
    const plants: PlantData[] = [];

    const xPositions = (() => {
      const pos: number[] = [];
      for (let i = 0; i < plantCount; i++) {
        const base = (i + 0.5) / plantCount;
        const jitter = (Math.random() - 0.5) * 0.12;
        pos.push(Math.max(0.04, Math.min(0.96, base + jitter)));
      }
      return pos;
    })();

    for (let i = 0; i < plantCount; i++) {
      const depth  = Math.random() * 0.8 + 0.2;
      const scale  = 0.5 + depth * 0.55;
      const stemH  = 160 * scale;
      const headR  = 38 * scale;
      const texIdx = depth > 0.65 ? 0 : depth > 0.35 ? 1 : 2;

      const tex    = plantTextures[texIdx];
      const planeW = tex.image.width  * scale;
      const planeH = tex.image.height * scale;

      const geo  = new THREE.PlaneGeometry(planeW, planeH);
      const mat  = new THREE.MeshBasicMaterial({
        map: tex, transparent: true, depthWrite: false,
        blending: THREE.NormalBlending,
        opacity: 0.55 + depth * 0.42,
      });
      const mesh = new THREE.Mesh(geo, mat);

      const xPx = xPositions[i] * W;
      mesh.position.set(xPx, H - planeH / 2 + 4, depth * 10);
      scene.add(mesh);

      plants.push({
        xNorm: xPositions[i],
        depth, stemHeight: stemH, headRadius: headR,
        noiseOffset: Math.random() * 100,
        mesh,
        seedsLeft: Math.floor(12 + Math.random() * 14),
        seedsTotal: 0,
        nextRelease: 1 + Math.random() * 4,
      });
    }

    // ── Seeds ─────────────────────────────────────────────────────────────────
    const seeds: SeedData[] = [];
    const maxSeeds = isMobile ? 60 : 130;

    const fluffMat = new THREE.MeshBasicMaterial({
      map: fluffTexture,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });

    function spawnSeed(plant: PlantData): void {
      if (seeds.length >= maxSeeds) return;
      if (plant.seedsLeft <= 0) return;

      const depth  = plant.depth * (0.7 + Math.random() * 0.3);
      const scale  = (0.06 + depth * 0.10) * (isMobile ? 0.75 : 1);
      const size   = 128 * scale;

      const geo  = new THREE.PlaneGeometry(size, size);
      const mat  = fluffMat.clone();
      mat.opacity = 0;

      const mesh = new THREE.Mesh(geo, mat);
      const px = plant.xNorm * container.clientWidth + (Math.random() - 0.5) * plant.headRadius * 2;
      const py = container.clientHeight - plant.stemHeight - plant.headRadius * 2 + (Math.random() - 0.5) * plant.headRadius;

      mesh.position.set(px, py, depth * 12);
      mesh.rotation.z = Math.random() * Math.PI * 2;
      scene.add(mesh);

      seeds.push({
        mesh, depth,
        vx: (Math.random() - 0.5) * 0.6,
        vy: -(0.3 + Math.random() * 0.5),
        phaseX: Math.random() * 100,
        phaseY: Math.random() * 100,
        freq: 0.3 + Math.random() * 0.5,
        rotSpeed: (Math.random() - 0.5) * 0.025,
        age: 0,
        lifetime: 12 + Math.random() * 18,
      });

      plant.seedsLeft--;
      plant.seedsTotal++;
    }

    // ── Wind state ────────────────────────────────────────────────────────────
    let windX = 0;
    let windTarget = 0;

    // ── Resize ────────────────────────────────────────────────────────────────
    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      renderer.setSize(w, h);
      cam.right = w; cam.bottom = h;
      cam.updateProjectionMatrix();
      plants.forEach(p => {
        const planeH = (p.mesh.geometry as THREE.PlaneGeometry).parameters.height;
        p.mesh.position.x = p.xNorm * w;
        p.mesh.position.y = h - planeH / 2 + 4;
      });
    };
    window.addEventListener('resize', handleResize);

    // ── Animation Loop ────────────────────────────────────────────────────────
    let rafId: number;
    let lastTime = performance.now();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = now / 1000;

      const cW = container.clientWidth;
      const cH = container.clientHeight;

      // Wind evolution
      windTarget = simplex2(t * 0.08, 0) * 0.8;
      windX += (windTarget - windX) * 0.012;

      // Plant sway
      plants.forEach(plant => {
        const sway1 = simplex2(t * 0.22 + plant.noiseOffset, 0) * 4.5;
        const sway2 = simplex2(t * 0.55 + plant.noiseOffset + 50, 0) * 1.8;
        const sway  = (sway1 + sway2) * plant.depth;

        const planeH = (plant.mesh.geometry as THREE.PlaneGeometry).parameters.height;
        const distFromPivot = cH - plant.mesh.position.y - planeH / 2;
        const tiltAmount = Math.sin((sway * Math.PI) / 180) * distFromPivot * 0.4;

        plant.mesh.position.x = plant.xNorm * cW + tiltAmount;
        plant.mesh.rotation.z = (sway * Math.PI) / 180;

        plant.nextRelease -= dt;
        if (plant.nextRelease <= 0) {
          if (plant.seedsLeft > 0 && Math.abs(windX) > 0.06) {
            spawnSeed(plant);
          }
          plant.nextRelease = 0.5 + Math.random() * 3.5;
        }
      });

      // Seed physics
      for (let i = seeds.length - 1; i >= 0; i--) {
        const s = seeds[i];
        s.age += dt;

        if (s.age >= s.lifetime) {
          scene.remove(s.mesh);
          s.mesh.geometry.dispose();
          (s.mesh.material as THREE.Material).dispose();
          seeds.splice(i, 1);
          continue;
        }

        const lifeRatio = s.age / s.lifetime;
        const fadeIn  = Math.min(s.age / 1.2, 1);
        const fadeOut = lifeRatio > 0.75 ? 1 - (lifeRatio - 0.75) / 0.25 : 1;
        const baseMat = s.mesh.material as THREE.MeshBasicMaterial;
        baseMat.opacity = Math.min(fadeIn * fadeOut * (0.5 + s.depth * 0.45), 1);

        const turbX = simplex2(t * s.freq + s.phaseX, 0) * 0.18;
        const turbY = simplex2(t * s.freq + s.phaseY, 50) * 0.12;

        const lateralForce = windX * 0.28 * s.depth;
        const liftVariance = simplex2(t * 0.4 + s.phaseX + 200, 0) * 0.06;

        s.vx += (lateralForce + turbX - s.vx * 0.04) * dt * 60;
        s.vy += (-0.012 + liftVariance + turbY - s.vy * 0.03) * dt * 60;

        s.mesh.position.x += s.vx;
        s.mesh.position.y += s.vy;
        s.mesh.rotation.z += s.rotSpeed + windX * 0.008;

        const scaleBase = 0.55 + s.depth * 0.7;
        const flutter   = 1 + simplex2(t * 2 + s.phaseX, 0) * 0.07;
        s.mesh.scale.setScalar(scaleBase * flutter);

        const m  = s.mesh;
        const sz = (m.geometry as THREE.PlaneGeometry).parameters.width * scaleBase;
        if (m.position.x < -sz)    m.position.x = cW + sz;
        if (m.position.x > cW + sz) m.position.x = -sz;
        if (m.position.y < -sz) {
          m.position.y = cH + sz;
          s.age = s.lifetime * 0.7;
        }
      }

      renderer.render(scene, cam);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      seeds.forEach(s => {
        scene.remove(s.mesh);
        s.mesh.geometry.dispose();
        (s.mesh.material as THREE.Material).dispose();
      });
      plants.forEach(p => {
        scene.remove(p.mesh);
        p.mesh.geometry.dispose();
        (p.mesh.material as THREE.Material).dispose();
      });
      plantTextures.forEach(t => t.dispose());
      fluffTexture.dispose();
      fluffMat.dispose();
      renderer.dispose();
      if (container && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
};
