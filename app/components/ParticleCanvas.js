"use client";

import { useEffect, useRef } from "react";
import styles from "./ParticleCanvas.module.css";

export default function ParticleCanvas() {
  const canvasRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    let THREE;
    async function init() {
      THREE = await import("three");

      const canvas = canvasRef.current;
      if (!canvas) return;
      const section = canvas.parentElement;

      const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(section.offsetWidth, section.offsetHeight);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        60,
        section.offsetWidth / section.offsetHeight,
        0.1,
        100
      );
      camera.position.z = 5;

      const count = 1500;
      const positions = new Float32Array(count * 3);
      const basePositions = new Float32Array(count * 3);

      for (let i = 0; i < count; i++) {
        const x = (Math.random() - 0.5) * 14;
        const y = (Math.random() - 0.5) * 10;
        const z = (Math.random() - 0.5) * 8;
        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;
        basePositions[i * 3] = x;
        basePositions[i * 3 + 1] = y;
        basePositions[i * 3 + 2] = z;
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

      const mat = new THREE.PointsMaterial({
        color: 0xaaaaff,
        size: 1.2,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const points = new THREE.Points(geo, mat);
      scene.add(points);

      let mouseX = 0,
        mouseY = 0;
      const onMouse = (e) => {
        const rect = section.getBoundingClientRect();
        mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouseY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      };
      section.addEventListener("mousemove", onMouse);

      let time = 0;
      function animate() {
        frameRef.current = requestAnimationFrame(animate);
        time += 0.005;

        const pos = geo.attributes.position.array;
        for (let i = 0; i < count; i++) {
          const i3 = i * 3;
          pos[i3] = basePositions[i3] + Math.sin(time + i * 0.1) * 0.08;
          pos[i3 + 1] =
            basePositions[i3 + 1] + Math.cos(time + i * 0.07) * 0.06;
          pos[i3 + 2] =
            basePositions[i3 + 2] + Math.sin(time * 0.5 + i * 0.05) * 0.04;
        }
        geo.attributes.position.needsUpdate = true;

        camera.rotation.x += 0.0002;
        camera.rotation.y += 0.0003;
        points.rotation.y = mouseX * 0.1;
        points.rotation.x = mouseY * 0.05;

        renderer.render(scene, camera);
      }
      animate();

      const onResize = () => {
        const w = section.offsetWidth;
        const h = section.offsetHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      window.addEventListener("resize", onResize);

      return () => {
        cancelAnimationFrame(frameRef.current);
        section.removeEventListener("mousemove", onMouse);
        window.removeEventListener("resize", onResize);
        geo.dispose();
        mat.dispose();
        renderer.dispose();
      };
    }

    const cleanup = init();
    return () => {
      cleanup.then((fn) => fn && fn());
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} id="particles-canvas" />;
}
