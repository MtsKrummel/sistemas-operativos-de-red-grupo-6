"use client";

import * as React from "react";
import * as THREE from "three";

/**
 * Boots a Three.js particle-network background into the provided canvas.
 * Re-creates the original behaviour: 90 additive particles linked by line
 * segments, slowly drifting and rotating the scene.
 */
export function useThreeBackground(canvasRef: React.RefObject<HTMLCanvasElement>) {
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      1,
      1000
    );
    camera.position.z = 300;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const COUNT = 90;
    const SPREAD = 560;
    const LINE_DIST = 120;

    const positions = new Float32Array(COUNT * 3);
    const velocities = new Float32Array(COUNT * 3);

    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * SPREAD;
      positions[i * 3 + 1] = (Math.random() - 0.5) * SPREAD;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 220;
      velocities[i * 3] = (Math.random() - 0.5) * 0.25;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.25;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.08;
    }

    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const dotMat = new THREE.PointsMaterial({
      color: 0x00e0ff,
      size: 2.4,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dots = new THREE.Points(dotGeo, dotMat);
    scene.add(dots);

    const lineMat = new THREE.LineBasicMaterial({
      color: 0x00e0ff,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    let lines: THREE.LineSegments | null = null;

    const updateLines = () => {
      if (lines) {
        scene.remove(lines);
        lines.geometry.dispose();
      }
      const linePositions: number[] = [];
      for (let i = 0; i < COUNT; i++) {
        for (let j = i + 1; j < COUNT; j++) {
          const dx = positions[i * 3] - positions[j * 3];
          const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
          const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (dist < LINE_DIST) {
            linePositions.push(
              positions[i * 3],
              positions[i * 3 + 1],
              positions[i * 3 + 2],
              positions[j * 3],
              positions[j * 3 + 1],
              positions[j * 3 + 2]
            );
          }
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
      lines = new THREE.LineSegments(geo, lineMat);
      scene.add(lines);
    };

    let frameCount = 0;
    let raf = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      for (let i = 0; i < COUNT; i++) {
        positions[i * 3] += velocities[i * 3];
        positions[i * 3 + 1] += velocities[i * 3 + 1];
        positions[i * 3 + 2] += velocities[i * 3 + 2];
        for (let a = 0; a < 3; a++) {
          const lim = a === 2 ? 100 : SPREAD / 2;
          if (Math.abs(positions[i * 3 + a]) > lim) {
            velocities[i * 3 + a] *= -1;
          }
        }
      }
      dotGeo.attributes.position.needsUpdate = true;
      frameCount++;
      if (frameCount % 3 === 0) updateLines();
      scene.rotation.y += 0.0004;
      renderer.render(scene, camera);
    };

    updateLines();
    animate();

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      dotGeo.dispose();
      lineMat.dispose();
      dotMat.dispose();
      lines?.geometry.dispose();
      scene.clear();
    };
  }, [canvasRef]);
}
