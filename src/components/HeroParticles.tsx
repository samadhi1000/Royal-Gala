import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const HeroParticles: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 16;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Canvas Texture Generator for Delicate Dandelion Pappus (Fluff Seed)
    const createDandelionTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 128;
      canvas.height = 128;
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;

      const cx = 64;
      const cy = 64;

      // 1. Center Core Seed Dot
      const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 6);
      coreGrad.addColorStop(0, 'rgba(255, 230, 180, 1.0)');
      coreGrad.addColorStop(1, 'rgba(212, 175, 55, 0.9)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fill();

      // 2. Feathery Radial Pappus Bristles (Dandelion Fluff)
      const numRays = 14;
      const rayLength = 32;

      ctx.strokeStyle = 'rgba(245, 235, 215, 0.6)';
      ctx.lineWidth = 1.2;

      for (let i = 0; i < numRays; i++) {
        const angle = (i * Math.PI * 2) / numRays;
        const ex = cx + Math.cos(angle) * rayLength;
        const ey = cy + Math.sin(angle) * rayLength;

        // Stem ray
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(ex, ey);
        ctx.stroke();

        // Little tip fluff on ray tip
        const tipGrad = ctx.createRadialGradient(ex, ey, 0, ex, ey, 4);
        tipGrad.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
        tipGrad.addColorStop(1, 'rgba(212, 175, 55, 0)');
        ctx.fillStyle = tipGrad;
        ctx.beginPath();
        ctx.arc(ex, ey, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Outer soft glow halo
      const haloGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, 60);
      haloGrad.addColorStop(0, 'rgba(255, 220, 150, 0.15)');
      haloGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 60, 0, Math.PI * 2);
      ctx.fill();

      return new THREE.CanvasTexture(canvas);
    };

    const dandelionTexture = createDandelionTexture();

    // Elegant Low Quantity Dandelion Seeds (80 on Desktop, 35 on Mobile)
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 35 : 80;

    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const initialPositions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    const rotationSpeeds = new Float32Array(count);

    const goldColor = new THREE.Color(0xD4AF37); // Champagne Gold
    const silverColor = new THREE.Color(0xF0F4F8); // Platinum Silver White

    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 38;
      const y = (Math.random() - 0.5) * 24;
      const z = (Math.random() - 0.5) * 12;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      initialPositions[i * 3] = x;
      initialPositions[i * 3 + 1] = y;
      initialPositions[i * 3 + 2] = z;

      velocities[i * 3] = 0;
      velocities[i * 3 + 1] = 0;
      velocities[i * 3 + 2] = 0;

      // Subtle blend between Gold and Silver fluff
      const c = Math.random() > 0.4 ? goldColor : silverColor;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      phases[i] = Math.random() * Math.PI * 2;
      rotationSpeeds[i] = (Math.random() - 0.5) * 0.02;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Particle Material
    const material = new THREE.PointsMaterial({
      size: isMobile ? 1.0 : 1.4,
      map: dandelionTexture || undefined,
      transparent: true,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.85,
    });

    const particlesMesh = new THREE.Points(geometry, material);
    scene.add(particlesMesh);

    // Smooth Mouse Cursor Trajectory & Wind Force
    let lastMouseX = 0;
    let lastMouseY = 0;
    let mouseVx = 0;
    let mouseVy = 0;
    let cursorX = -100;
    let cursorY = -100;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / container.clientWidth - 0.5) * 38;
      const y = -((e.clientY - rect.top) / container.clientHeight - 0.5) * 24;

      mouseVx = (x - lastMouseX) * 0.8;
      mouseVy = (y - lastMouseY) * 0.8;

      lastMouseX = x;
      lastMouseY = y;
      cursorX = x;
      cursorY = y;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = container.getBoundingClientRect();
        const x = ((e.touches[0].clientX - rect.left) / container.clientWidth - 0.5) * 38;
        const y = -((e.touches[0].clientY - rect.top) / container.clientHeight - 0.5) * 24;

        mouseVx = (x - lastMouseX) * 0.8;
        mouseVy = (y - lastMouseY) * 0.8;

        lastMouseX = x;
        lastMouseY = y;
        cursorX = x;
        cursorY = y;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    // Responsive Resize
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Decay mouse wind velocity gradually
      mouseVx *= 0.92;
      mouseVy *= 0.92;

      const posAttr = geometry.attributes.position as THREE.BufferAttribute;
      const posArray = posAttr.array as Float32Array;

      for (let i = 0; i < count; i++) {
        const idx = i * 3;

        // Current coordinates
        let px = posArray[idx];
        let py = posArray[idx + 1];
        let pz = posArray[idx + 2];

        // 1. Natural Dandelion Gentle Breeze Drift (Upward + Pendulum Sway)
        const swayX = Math.sin(time * 0.8 + phases[i]) * 0.015;
        const upwardDriftY = 0.008 + Math.cos(time * 0.5 + phases[i]) * 0.003;

        // 2. Cursor Wind Impulse Physics
        const dx = px - cursorX;
        const dy = py - cursorY;
        const distSq = dx * dx + dy * dy;
        const radiusSq = 36; // 6 units radius trigger zone

        if (distSq < radiusSq && distSq > 0.001) {
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / 6) * 0.08;
          const nx = dx / dist;
          const ny = dy / dist;

          // Push seeds in direction of cursor movement + radial breeze
          velocities[idx] += nx * force + mouseVx * 0.15;
          velocities[idx + 1] += ny * force + mouseVy * 0.15;
        }

        // Apply velocity with damping
        px += swayX + velocities[idx];
        py += upwardDriftY + velocities[idx + 1];
        pz += Math.sin(time * 0.3 + phases[i]) * 0.005;

        // Velocity damping (air resistance)
        velocities[idx] *= 0.95;
        velocities[idx + 1] *= 0.95;

        // Boundary wrap: if seed floats off top/sides, wrap back gracefully
        if (py > 14) py = -14;
        if (px > 22) px = -22;
        if (px < -22) px = 22;

        posArray[idx] = px;
        posArray[idx + 1] = py;
        posArray[idx + 2] = pz;
      }

      posAttr.needsUpdate = true;

      // Slow elegant rotation of overall fluff field
      particlesMesh.rotation.z = Math.sin(time * 0.1) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none z-0 opacity-90 overflow-hidden"
    />
  );
};
