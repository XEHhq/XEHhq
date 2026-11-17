"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/** Slowest continuous spin speed, in radians per second. */
const SPIN_SPEED = 0.08;
/** Maximum cursor-follow tilt, in radians. */
const POINTER_TURN = 0.15;
/** Maximum cursor-follow shift, in world units. */
const POINTER_SHIFT = 0.08;

/**
 * The XEH mark from public/models/XEH.gltf, rendered behind the hero copy.
 * The canvas is decorative: no pointer events, aria-hidden, and rendered
 * from a client-only effect so the server HTML stays plain markup. If
 * WebGL or the model fails to load, the hero renders as before.
 *
 * The plate spins slowly on its own and tilts a little toward the cursor.
 * prefers-reduced-motion gets a static frame.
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

    // Cursor position normalized to -1..1 across the hero section.
    const pointer = { x: 0, y: 0 };
    // Eased pose, driven toward the cursor each frame.
    const pose = { x: 0, y: 0, shiftX: 0, shiftY: 0 };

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

      // Sit the mark right of center on wide screens, right-of-middle otherwise.
      const portrait = width / height < 0.8;
      base.x = portrait ? 0.45 : 1.15;
      base.y = portrait ? 0.1 : 0.15;
      group.position.x = base.x;
      group.position.y = base.y;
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
            color: new THREE.Color(0xe6e8e9),
            metalness: 1,
            roughness: 0.08,
            envMapIntensity: 2.2,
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

    function onPointerMove(event: PointerEvent) {
      const rect = section.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      const inside = Math.abs(x) <= 1 && Math.abs(y) <= 1;
      pointer.x = inside ? x : 0;
      pointer.y = inside ? -y : 0;
    }

    function onPointerLeave() {
      pointer.x = 0;
      pointer.y = 0;
    }

    const clock = new THREE.Clock();
    let raf = 0;

    function tick() {
      raf = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();

      // Slow continuous spin with a gentle sway and bob.
      const spin = t * SPIN_SPEED;
      const sway = Math.sin(t * 0.3) * 0.06;
      const bob = Math.sin(t * 0.5) * 0.04;

      // Cursor follow, eased in.
      const ease = 0.04;
      pose.y += (pointer.x * POINTER_TURN - pose.y) * ease;
      pose.x += (pointer.y * POINTER_TURN - pose.x) * ease;
      pose.shiftX += (pointer.x * POINTER_SHIFT - pose.shiftX) * ease;
      pose.shiftY += (pointer.y * POINTER_SHIFT - pose.shiftY) * ease;

      group.rotation.y = spin + pose.y;
      // A constant slight tilt so the face catches different parts of the
      // environment as it turns, which is where the metal reads as shiny.
      group.rotation.x = -0.3 + sway + pose.x;
      group.position.x = base.x + pose.shiftX;
      group.position.y = base.y + bob + pose.shiftY;

      renderer.render(scene, camera);
    }

    const observer = new ResizeObserver(resize);
    observer.observe(section);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onPointerLeave);

    resize();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      tick();
    } else {
      renderer.render(scene, camera);
    }

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("mouseleave", onPointerLeave);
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
