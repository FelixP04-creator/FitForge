import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

function Dumbbell3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const meshRef = useRef<THREE.Group | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const mount = mountRef.current;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404060, 2);
    scene.add(ambientLight);
    const keyLight = new THREE.DirectionalLight(0xff4444, 1.5);
    keyLight.position.set(5, 3, 5);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x4444ff, 1);
    rimLight.position.set(-5, -2, -3);
    scene.add(rimLight);
    const fillLight = new THREE.DirectionalLight(0xffffff, 1.5);
    fillLight.position.set(0, 0, 5);
    scene.add(fillLight);

    // Dumbbell group
    const dumbbell = new THREE.Group();

    // Handle
    const handleGeo = new THREE.CylinderGeometry(0.12, 0.12, 3, 32);
    const handleMat = new THREE.MeshStandardMaterial({
      color: 0x4a5568,
      metalness: 0.9,
      roughness: 0.2,
    });
    const handle = new THREE.Mesh(handleGeo, handleMat);
    dumbbell.add(handle);

    // Grip texture on handle
    const gripGeo = new THREE.TorusGeometry(0.14, 0.02, 16, 32);
    const gripMat = new THREE.MeshStandardMaterial({
      color: 0x1a202c,
      metalness: 0.3,
      roughness: 0.8,
    });
    for (let i = -1.2; i <= 1.2; i += 0.3) {
      const grip = new THREE.Mesh(gripGeo, gripMat);
      grip.position.y = i;
      grip.rotation.x = Math.PI / 2;
      dumbbell.add(grip);
    }

    // Weight plates function
    const createWeight = (yOffset: number) => {
      const group = new THREE.Group();

      // Outer plates (larger)
      const outerGeo = new THREE.CylinderGeometry(0.7, 0.7, 0.2, 32);
      const weightMat = new THREE.MeshStandardMaterial({
        color: 0x2d3748,
        metalness: 0.95,
        roughness: 0.1,
      });
      const outer = new THREE.Mesh(outerGeo, weightMat);
      outer.position.y = yOffset;
      outer.castShadow = true;
      group.add(outer);

      // Inner plates (slightly smaller)
      const innerGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.2, 32);
      const inner = new THREE.Mesh(innerGeo, weightMat);
      const innerOffset = yOffset > 0 ? yOffset - 0.25 : yOffset + 0.25;
      inner.position.y = innerOffset;
      group.add(inner);

      // Smaller plate
      const smallGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.2, 32);
      const small = new THREE.Mesh(smallGeo, weightMat);
      const smallOffset = yOffset > 0 ? yOffset - 0.5 : yOffset + 0.5;
      small.position.y = smallOffset;
      group.add(small);

      // Collar
      const collarGeo = new THREE.TorusGeometry(0.15, 0.04, 16, 32);
      const collarMat = new THREE.MeshStandardMaterial({
        color: 0xe53e3e,
        metalness: 0.5,
        roughness: 0.3,
      });
      const collar = new THREE.Mesh(collarGeo, collarMat);
      const collarOffset = yOffset > 0 ? yOffset - 0.75 : yOffset + 0.75;
      collar.position.y = collarOffset;
      collar.rotation.x = Math.PI / 2;
      group.add(collar);

      return group;
    };

    // Add weights to both ends
    const topWeights = createWeight(1.7);
    const bottomWeights = createWeight(-1.7);
    dumbbell.add(topWeights);
    dumbbell.add(bottomWeights);

    scene.add(dumbbell);
    meshRef.current = dumbbell;

    // Initial tilt for visual appeal
    dumbbell.rotation.x = -0.3;
    dumbbell.rotation.z = 0.5;

    // Scroll handler
    const onScroll = () => {
      if (!meshRef.current) return;
      meshRef.current.rotation.y = window.scrollY * 0.003;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // Mouse parallax
    const onMouseMove = (e: MouseEvent) => {
      if (!meshRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 0.3;
      const y = (e.clientY / window.innerHeight - 0.5) * 0.3;
      meshRef.current.rotation.x = -0.3 + y;
      meshRef.current.rotation.z = 0.5 + x;
    };
    window.addEventListener('mousemove', onMouseMove);

    // Touch parallax for mobile
    const onTouchMove = (e: TouchEvent) => {
      if (!meshRef.current || !e.touches[0]) return;
      const x = (e.touches[0].clientX / window.innerWidth - 0.5) * 0.3;
      const y = (e.touches[0].clientY / window.innerHeight - 0.5) * 0.3;
      meshRef.current.rotation.x = -0.3 + y;
      meshRef.current.rotation.z = 0.5 + x;
    };
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    // Animation loop
    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    // Resize handler
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('touchmove', onTouchMove);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: 0.5 }}
    />
  );
}

export default Dumbbell3D;
