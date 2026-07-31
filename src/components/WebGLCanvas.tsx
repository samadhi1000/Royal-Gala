import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const WebGLCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 15;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 1. Floating Gold Polyhedron (Royal Gem / Crown Mesh)
    const geometry = new THREE.IcosahedronGeometry(3.5, 0);
    
    // Custom Gold Wireframe + Solid Material Blend
    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xD4AF37,
      metalness: 0.9,
      roughness: 0.2,
      wireframe: true,
    });
    const mainMesh = new THREE.Mesh(geometry, goldMaterial);
    scene.add(mainMesh);

    // Inner Solid Core
    const innerGeometry = new THREE.IcosahedronGeometry(2.2, 1);
    const innerMaterial = new THREE.MeshStandardMaterial({
      color: 0x9A7B1C,
      metalness: 1.0,
      roughness: 0.1,
      transparent: true,
      opacity: 0.6,
    });
    const innerMesh = new THREE.Mesh(innerGeometry, innerMaterial);
    scene.add(innerMesh);

    // 2. 3D Golden Stardust Particle System
    const particleCount = window.innerWidth < 768 ? 200 : 450;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40;
      scales[i] = Math.random() * 0.15 + 0.05;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    const particleMaterial = new THREE.PointsMaterial({
      color: 0xE6C875,
      size: 0.18,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });

    const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleSystem);

    // 3. Lighting Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xD4AF37, 3, 50);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);

    const cyanLight = new THREE.PointLight(0x00D5FF, 1.5, 50);
    cyanLight.position.set(-10, -10, -10);
    scene.add(cyanLight);

    // 4. Mouse / Touch Movement Interactivity
    let targetX = 0;
    let targetY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (event.touches.length > 0) {
        mouseX = (event.touches[0].clientX / window.innerWidth - 0.5) * 2;
        mouseY = (event.touches[0].clientY / window.innerHeight - 0.5) * 2;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    // 5. Responsive Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // 6. Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth interpolation to target mouse position
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      // Rotate Main Polyhedron Mesh
      mainMesh.rotation.x = elapsedTime * 0.2 + targetY * 0.5;
      mainMesh.rotation.y = elapsedTime * 0.25 + targetX * 0.5;

      // Rotate Inner Mesh in opposite direction
      innerMesh.rotation.x = -elapsedTime * 0.15;
      innerMesh.rotation.y = -elapsedTime * 0.3;

      // Rotate Particles slowly
      particleSystem.rotation.y = elapsedTime * 0.03 + targetX * 0.2;
      particleSystem.rotation.x = elapsedTime * 0.02 + targetY * 0.2;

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
      className="fixed inset-0 pointer-events-none z-0 opacity-40 mix-blend-screen overflow-hidden"
    />
  );
};
