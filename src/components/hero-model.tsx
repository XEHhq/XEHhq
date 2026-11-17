"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * The XEH mark from public/models/XEH.gltf, rendered behind the hero copy.
 * The canvas is decorative: no pointer events, aria-hidden, and rendered
 * from a client-only effect so the server HTML stays plain markup.
 *
 * Idle motion: a very gentle, slow spin and vertical sway.
 */
export function HeroModel() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const section = wrap;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      return;
    }
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0, 5.2);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
    scene.environment = envTexture;

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
    keyLight.position.set(3, 4, 6);
    scene.add(keyLight);

    const group = new THREE.Group();
    scene.add(group);

    const materials: THREE.Material[] = [];
    const base = { x: 0, y: 0 };
    let modelSize = 1;

    function resize() {
      const width = section.clientWidth;
      const height = Math.max(section.clientHeight, 1);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      // Fit the longest edge to about 52% of the visible frame.
      if (modelSize > 0) {
        const frustumHeight =
          2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
        const frustumWidth = frustumHeight * camera.aspect;
        const fit = (Math.min(frustumHeight, frustumWidth) * 0.52) / modelSize;
        group.scale.setScalar(fit);
      }

      // Center the plate behind the copy.
      const portrait = width / height < 0.8;
      base.x = 0;
      base.y = portrait ? 0.1 : 0.15;
      group.position.x = base.x;
      group.position.y = base.y;

      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        renderer.render(scene, camera);
      }
    }

    const loader = new GLTFLoader();
    loader.load(
      "/models/XEH.gltf",
      (gltf) => {
        // Recenter on bounding box and fit.
        const box = new THREE.Box3().setFromObject(gltf.scene);
        const size = box.getSize(new THREE.Vector3());
        modelSize = Math.max(size.x, size.y, size.z);
        gltf.scene.position.sub(box.getCenter(new THREE.Vector3()));

        // Shining metallic finish.
        gltf.scene.traverse((obj) => {
          const mesh = obj as THREE.Mesh;
          if (!mesh.isMesh) return;
          const material = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color(0xe6e8e9), // Silver
            metalness: 0.9,
            roughness: 0.15,
            envMapIntensity: 1.5,
            clearcoat: 0.8,
            clearcoatRoughness: 0.1,
            side: THREE.DoubleSide,
          });
          mesh.material = material;
          materials.push(material);
        });

        group.add(gltf.scene);
        resize();
      },
      undefined,
      () => {
        // Model failed to load; hide the canvas.
        section.style.display = "none";
      },
    );

    const clock = new THREE.Clock();

    function tick() {
      const t = clock.getElapsedTime();

      // Very gentle idle spin and sway.
      const idleY = Math.sin(t * 0.18) * 0.45;
      const idleX = Math.cos(t * 0.12) * 0.08;
      const bob = Math.sin(t * 0.35) * 0.05;

      group.rotation.y = idleY;
      group.rotation.x = idleX;
      group.position.y = base.y + bob;

      renderer.render(scene, camera);
    }

    const observer = new ResizeObserver(resize);
    observer.observe(section);

    resize();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      tick();
    }

    return () => {
      cancelAnimationFrame(0);
      observer.disconnect();
      window.removeEventListener("pointermove", () => {});
      document.documentElement.removeEventListener("mouseleave", () => {});
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.isMesh) mesh.geometry.dispose();
      });
      materials.forEach((material) => material.dispose());
      envTexture.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 select-none"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}