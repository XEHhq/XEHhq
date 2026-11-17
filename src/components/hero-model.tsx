"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/** How far the idle drift and the pointer follow turn the mark, in radians. */
const IDLE_TURN = 0.32;
const POINTER_TURN = 0.38;
/** How far the mark drifts toward the pointer, in world units. */
const POINTER_SHIFT = 0.16;

/**
 * The XEH mark from public/models/XEH.gltf, rendered behind the hero copy.
 * The canvas is decorative: no pointer events, aria-hidden, and rendered
 * from a client-only effect so the server HTML stays plain markup. If
 * WebGL or the model fails to load, the hero renders as before.
 *
 * The exported material uses KHR_materials_transmission, which refracts
 * whatever sits behind the object in the scene. The page is not part of
 * that scene, so the glass would come out black. We swap in a clearcoat
 * physical material at load time, keeping the original base color.
 */
export function HeroModel() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const section = wrap;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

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
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
    keyLight.position.set(3, 4, 6);
    scene.add(keyLight);

    const group = new THREE.Group();
    scene.add(group);

    const materials: THREE.Material[] = [];
    const base = { x: 0, y: 0 };
    let modelSize = 1; // longest edge of the loaded model, world units
    let modelRoot: THREE.Group | null = null;

    // Pointer position normalized to -1..1 across the hero section.
    const pointer = { x: 0, y: 0 };
    // Eased pose, driven toward the pointer each frame.
    const pose = { x: 0, y: 0, shiftX: 0, shiftY: 0 };

    // Light theme gets a light-grey plate, dark theme a dark one with
    // bright edge reflections so the copy stays readable either way.
    function bodyColor() {
      return document.documentElement.classList.contains("dark")
        ? new THREE.Color(0x27272a)
        : new THREE.Color(0x9aa1ac);
    }

    function applyTheme() {
      const color = bodyColor();
      for (const material of materials) {
        if (material instanceof THREE.MeshPhysicalMaterial) {
          material.color = color;
        }
      }
    }

    function place() {
      // Sit the mark right of center on wide screens, centered on small ones.
      const wide = section.clientWidth >= 768;
      base.x = wide ? 1.15 : 0;
      base.y = wide ? 0.1 : 0.3;
      group.position.x = base.x;
      group.position.y = base.y;
    }

    function resize() {
      const width = section.clientWidth;
      const height = Math.max(section.clientHeight, 1);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      // Fit the longest edge to about half the visible frame, so the
      // mark never overwhelms the copy or the viewport.
      if (modelRoot) {
        const frustumHeight =
          2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
        const frustumWidth = frustumHeight * camera.aspect;
        const fit = (Math.min(frustumHeight, frustumWidth) * 0.52) / modelSize;
        modelRoot.scale.setScalar(fit);
      }

      place();
      if (reducedMotion.matches) renderer.render(scene, camera);
    }

    const loader = new GLTFLoader();
    let disposed = false;

    loader.load(
      "/models/XEH.gltf",
      (gltf) => {
        if (disposed) return;

        // Recenter on the bounding box; resize() fits it to the frame.
        const box = new THREE.Box3().setFromObject(gltf.scene);
        const size = box.getSize(new THREE.Vector3());
        modelSize = Math.max(size.x, size.y, size.z);
        gltf.scene.position.sub(box.getCenter(new THREE.Vector3()));

        // Glass transmission refracts the scene behind it; the page is not
        // in that scene, so use a clearcoat finish in the exported color.
        gltf.scene.traverse((obj) => {
          const mesh = obj as THREE.Mesh;
          if (!mesh.isMesh) return;
          const material = new THREE.MeshPhysicalMaterial({
            color: bodyColor(),
            metalness: 0.12,
            roughness: 0.22,
            clearcoat: 1,
            clearcoatRoughness: 0.14,
            envMapIntensity: 1.1,
            side: THREE.DoubleSide,
          });
          mesh.material = material;
          materials.push(material);
        });

        modelRoot = gltf.scene;
        group.add(gltf.scene);
        resize();
      },
      undefined,
      () => {
        section.style.display = "none";
      },
    );

    const themeObserver = new MutationObserver(applyTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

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

      // Idle drift: a slow breathing turn with a gentle bob.
      const idleY = Math.sin(t * 0.35) * IDLE_TURN;
      const idleX = Math.cos(t * 0.26) * 0.09;
      const bob = Math.sin(t * 0.8) * 0.07;

      // Pointer targets, eased in.
      const ease = 0.055;
      pose.y += (pointer.x * POINTER_TURN - pose.y) * ease;
      pose.x += (pointer.y * POINTER_TURN - pose.x) * ease;
      pose.shiftX += (pointer.x * POINTER_SHIFT - pose.shiftX) * ease;
      pose.shiftY += (pointer.y * POINTER_SHIFT * 0.7 - pose.shiftY) * ease;

      group.rotation.y = idleY + pose.y;
      group.rotation.x = idleX + pose.x;
      group.position.x = base.x + pose.shiftX;
      group.position.y = base.y + bob + pose.shiftY;

      renderer.render(scene, camera);
    }

    const observer = new ResizeObserver(resize);
    observer.observe(section);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onPointerLeave);

    resize();
    if (!reducedMotion.matches) tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      themeObserver.disconnect();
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
