import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const HeroParticles: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      65,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 18;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Dynamic Canvas Particle Texture Generator for Glowing Diamond Dust
    const createParticleTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;

      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 1.0)');
      gradient.addColorStop(0.2, 'rgba(255, 230, 180, 0.8)');
      gradient.addColorStop(0.5, 'rgba(212, 175, 55, 0.35)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(32, 32, 32, 0, Math.PI * 2);
      ctx.fill();

      return new THREE.CanvasTexture(canvas);
    };

    const particleTexture = createParticleTexture();

    // Dual-Tone Particles Setup (Gold & Platinum Silver)
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 350 : 850;

    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const initialPositions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    const speeds = new Float32Array(count);

    // Color definitions
    const goldColor = new THREE.Color(0xD4AF37); // Rich Gold
    const brightGoldColor = new THREE.Color(0xFFD700); // 24K Gold
    const silverColor = new THREE.Color(0xE2E8F0); // Platinum Silver
    const brightSilverColor = new THREE.Color(0xFFFFFF); // Brilliant Diamond Silver

    for (let i = 0; i < count; i++) {
      // Spread positions across wide area
      const x = (Math.random() - 0.5) * 45;
      const y = (Math.random() - 0.5) * 30;
      const z = (Math.random() - 0.5) * 20;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      initialPositions[i * 3] = x;
      initialPositions[i * 3 + 1] = y;
      initialPositions[i * 3 + 2] = z;

      // 50% Gold, 50% Silver color blend
      const isGold = Math.random() > 0.45;
      let particleColor: THREE.Color;

      if (isGold) {
        particleColor = Math.random() > 0.5 ? goldColor : brightGoldColor;
      } else {
        particleColor = Math.random() > 0.5 ? silverColor : brightSilverColor;
      }

      colors[i * 3] = particleColor.r;
      colors[i * 3 + 1] = particleColor.g;
      colors[i * 3 + 2] = particleColor.b;

      // Random particle size & float speed
      sizes[i] = Math.random() * 0.4 + 0.15;
      phases[i] = Math.random() * Math.PI * 2;
      speeds[i] = Math.random() * 0.4 + 0.1;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Particle Shader Material
    const material = new THREE.PointsMaterial({
      size: isMobile ? 0.35 : 0.45,
      map: particleTexture || undefined,
      transparent: true,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.85,
    });

    const particlesMesh = new THREE.Points(geometry, material);
    scene.add(particlesMesh);

    // Mouse Interaction Setup
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      targetMouseX = (x / container.clientWidth - 0.5) * 35;
      targetMouseY = -(y / container.clientHeight - 0.5) * 20;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = container.getBoundingClientRect();
        const x = e.touches[0].clientX - rect.left;
        const y = e.touches[0].clientY - rect.top;

        targetMouseX = (x / container.clientWidth - 0.5) * 35;
        targetMouseY = -(y / container.clientHeight - 0.5) * 20;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    // Resize handler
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

      // Smooth mouse position damping
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      const posAttr = geometry.attributes.position as THREE.BufferAttribute;
      const posArray = posAttr.array as Float32Array;

      for (let i = 0; i < count; i++) {
        const idx = i * 3;
        const initX = initialPositions[idx];
        const initY = initialPositions[idx + 1];
        const initZ = initialPositions[idx + 2];

        // Organic floating wave physics
        const waveX = Math.sin(time * speeds[i] + phases[i]) * 0.6;
        const waveY = Math.cos(time * (speeds[i] * 0.8) + phases[i]) * 0.8;

        // Interactive cursor repulsion
        const dx = initX - mouseX;
        const dy = initY - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let forceX = 0;
        let forceY = 0;

        if (dist < 8) {
          const angle = Math.atan2(dy, dx);
          const push = (8 - dist) * 0.3;
          forceX = Math.cos(angle) * push;
          forceY = Math.sin(angle) * push;
        }

        // Apply updated coordinates
        posArray[idx] = initX + waveX + forceX;
        posArray[idx + 1] = initY + waveY + forceY;
        posArray[idx + 2] = initZ + Math.sin(time * 0.5 + phases[i]) * 0.4;
      }

      posAttr.needsUpdate = true;

      // Slow rotation for luxury depth effect
      particlesMesh.rotation.y = time * 0.02;
      particlesMesh.rotation.x = Math.sin(time * 0.01) * 0.05;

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
      className="absolute inset-0 pointer-events-none z-0 opacity-85 overflow-hidden"
    />
  );
};
