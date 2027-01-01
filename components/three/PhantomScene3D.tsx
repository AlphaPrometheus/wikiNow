"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export type SceneMode = "holo" | "wireframe" | "ballistic";

interface PhantomScene3DProps {
  mode?: SceneMode;
  className?: string;
}

export function PhantomScene3D({
  mode = "holo",
  className = "",
}: PhantomScene3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<SceneMode>(mode);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 480;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.75, 5.6);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x88ccff, 0.7);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0x00e5ff, 2.2);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff4d00, 1.8);
    rimLight.position.set(-4, -2, -3);
    scene.add(rimLight);

    // Master rig for mouse parallax & idle float
    const rigGroup = new THREE.Group();
    scene.add(rigGroup);

    // Weapon group (VX-9 PHANTOM Rail Carbine silhouette)
    const weaponGroup = new THREE.Group();
    weaponGroup.rotation.z = 0.08;
    rigGroup.add(weaponGroup);

    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x0f1722,
      metalness: 0.85,
      roughness: 0.28,
      transparent: true,
      opacity: 0.92,
    });

    const accentMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.85,
    });

    const edgeMat = new THREE.LineBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.72,
    });

    const amberEdgeMat = new THREE.LineBasicMaterial({
      color: 0xff4d00,
      transparent: true,
      opacity: 0.85,
    });

    const weaponMeshes: THREE.Mesh[] = [];
    const weaponEdges: THREE.LineSegments[] = [];

    function addPart(
      geometry: THREE.BufferGeometry,
      pos: [number, number, number],
      rot: [number, number, number] = [0, 0, 0],
      useAccent = false,
      useAmberEdge = false
    ) {
      const mat = useAccent ? accentMat : bodyMat;
      const mesh = new THREE.Mesh(geometry, mat);
      mesh.position.set(...pos);
      mesh.rotation.set(...rot);
      weaponGroup.add(mesh);
      weaponMeshes.push(mesh);

      const edgesGeo = new THREE.EdgesGeometry(geometry, 18);
      const edges = new THREE.LineSegments(
        edgesGeo,
        useAmberEdge ? amberEdgeMat : edgeMat
      );
      edges.position.set(...pos);
      edges.rotation.set(...rot);
      weaponGroup.add(edges);
      weaponEdges.push(edges);
    }

    // Main Receiver
    addPart(new THREE.BoxGeometry(1.75, 0.36, 0.24), [0, 0, 0]);
    // Upper Rail / Shroud
    addPart(new THREE.BoxGeometry(2.15, 0.14, 0.18), [0.18, 0.24, 0]);
    // Angled Handguard
    addPart(new THREE.BoxGeometry(1.15, 0.24, 0.22), [1.15, 0.05, 0]);
    // Rail Barrel
    addPart(
      new THREE.CylinderGeometry(0.05, 0.05, 1.35, 8),
      [1.95, 0.06, 0],
      [0, 0, Math.PI / 2]
    );
    // Muzzle Brake (angular)
    addPart(new THREE.BoxGeometry(0.32, 0.16, 0.16), [2.62, 0.06, 0], [0, 0, 0], false, true);
    // Holographic Optic Housing
    addPart(new THREE.BoxGeometry(0.42, 0.2, 0.18), [0.05, 0.42, 0]);
    // Optic Glowing Core
    addPart(new THREE.BoxGeometry(0.16, 0.08, 0.12), [0.05, 0.42, 0], [0, 0, 0], true);
    // Energy Core Strip along receiver
    addPart(new THREE.BoxGeometry(0.85, 0.05, 0.26), [0.15, 0.02, 0], [0, 0, 0], true);
    // Angled Magazine
    addPart(
      new THREE.BoxGeometry(0.24, 0.72, 0.16),
      [0.32, -0.48, 0],
      [0, 0, 0.24]
    );
    // Pistol Grip
    addPart(
      new THREE.BoxGeometry(0.2, 0.56, 0.16),
      [-0.48, -0.42, 0],
      [0, 0, -0.28]
    );
    // Skeletonized Stock Top & Bottom
    addPart(new THREE.BoxGeometry(0.95, 0.12, 0.16), [-1.28, 0.12, 0]);
    addPart(
      new THREE.BoxGeometry(0.88, 0.09, 0.14),
      [-1.24, -0.14, 0],
      [0, 0, 0.24]
    );
    // Buttpad
    addPart(new THREE.BoxGeometry(0.14, 0.44, 0.18), [-1.76, -0.02, 0], [0, 0, 0], false, true);

    // Gyroscopic HUD Targeting Rings
    const ringsGroup = new THREE.Group();
    rigGroup.add(ringsGroup);

    const ringGeo1 = new THREE.TorusGeometry(2.15, 0.012, 8, 64);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.42,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 2.6;
    ringsGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.55, 0.01, 6, 48);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xff4d00,
      transparent: true,
      opacity: 0.35,
      wireframe: true,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.y = Math.PI / 3;
    ringsGroup.add(ring2);

    const ringGeo3 = new THREE.RingGeometry(1.72, 1.75, 6);
    const ringMat3 = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.25,
    });
    const hexFrame = new THREE.Mesh(ringGeo3, ringMat3);
    hexFrame.position.z = -0.6;
    ringsGroup.add(hexFrame);

    // Perspective Tactical Grid Floor
    const gridHelper = new THREE.GridHelper(18, 28, 0x00e5ff, 0x102030);
    gridHelper.position.y = -1.65;
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = 0.28;
    scene.add(gridHelper);

    // Floating Ballistic Particles
    const particleCount = 110;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0x00e5ff,
      size: 0.045,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Mouse Parallax Tracking
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetPointer.x = Math.max(-1, Math.min(1, nx));
      targetPointer.y = Math.max(-1, Math.min(1, ny));
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    // Resize Observer
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Animation Loop
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const activeMode = modeRef.current;

      // Smooth pointer interpolation
      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.06;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.06;

      // Update colors & materials per mode
      if (activeMode === "wireframe") {
        bodyMat.opacity = 0.08;
        edgeMat.color.setHex(0x00e5ff);
        edgeMat.opacity = 0.95;
        accentMat.color.setHex(0x00e5ff);
        ringMat1.color.setHex(0x00e5ff);
        particleMat.color.setHex(0x00e5ff);
      } else if (activeMode === "ballistic") {
        bodyMat.opacity = 0.94;
        edgeMat.color.setHex(0xff4d00);
        edgeMat.opacity = 0.9;
        accentMat.color.setHex(0xff2a54);
        ringMat1.color.setHex(0xff4d00);
        particleMat.color.setHex(0xff4d00);
      } else {
        bodyMat.opacity = 0.92;
        edgeMat.color.setHex(0x00e5ff);
        edgeMat.opacity = 0.72;
        accentMat.color.setHex(0x00e5ff);
        ringMat1.color.setHex(0x00e5ff);
        particleMat.color.setHex(0x00e5ff);
      }

      // Weapon float + subtle rotation + pointer parallax
      const spinSpeed = activeMode === "ballistic" ? 0.35 : 0.18;
      weaponGroup.rotation.y =
        Math.sin(elapsed * 0.5) * 0.28 +
        elapsed * spinSpeed * 0.25 +
        currentPointer.x * 0.45;
      weaponGroup.rotation.x = currentPointer.y * 0.22;
      weaponGroup.position.y = Math.sin(elapsed * 1.4) * 0.12;

      // Gyro rings
      const gyroBoost = activeMode === "ballistic" ? 2.1 : 1;
      ring1.rotation.z = elapsed * 0.25 * gyroBoost;
      ring2.rotation.x = elapsed * 0.18 * gyroBoost;
      ring2.rotation.z = -elapsed * 0.14 * gyroBoost;
      hexFrame.rotation.z = -elapsed * 0.08;

      // Particles drift
      particles.rotation.y = elapsed * 0.04;

      // Camera subtle parallax
      camera.position.x = currentPointer.x * 0.35;
      camera.position.y = 0.75 + currentPointer.y * 0.25;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      resizeObserver.disconnect();

      weaponMeshes.forEach((m) => m.geometry.dispose());
      weaponEdges.forEach((e) => e.geometry.dispose());
      ringGeo1.dispose();
      ringGeo2.dispose();
      ringGeo3.dispose();
      particleGeo.dispose();

      bodyMat.dispose();
      accentMat.dispose();
      edgeMat.dispose();
      amberEdgeMat.dispose();
      ringMat1.dispose();
      ringMat2.dispose();
      ringMat3.dispose();
      particleMat.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglError) {
    return (
      <div
        className={`flex items-center justify-center border border-[#00e5ff]/25 bg-[#0d121a]/80 clip-chamfer ${className}`}
      >
        <p className="font-mono text-xs text-[#7c8ea6]">
          [3D TACTICAL VIEWPORT // WEBGL UNAVAILABLE]
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Mô hình 3D vũ khí VX-9 Phantom"
      className={`relative w-full h-full select-none ${className}`}
    />
  );
}
