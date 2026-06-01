"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

const MODEL_PATH = "/generated/brand/afn-logo-3d-metal.gltf";
const MODEL_OFFSET_X = 0.35;
const AFN_LIME = 0xafd60d;
const AFN_LIME_SOFT = 0xe7f6a3;
const AFN_DARK = 0x111111;
const AFN_OLIVE_METAL = 0x5f7408;

export function HeroModel() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [modelReady, setModelReady] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let isActive = true;

    setModelReady(false);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(25, 1, 0.1, 100);
    camera.position.set(7, 0, 7.6);
    camera.lookAt(0, 0, 0);

    const supportProbe = document.createElement("canvas");
    const hasWebGL = Boolean(
      supportProbe.getContext("webgl2") ?? supportProbe.getContext("webgl")
    );

    if (!hasWebGL) {
      return () => {
        isActive = false;
      };
    }

    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
      });
    } catch (error) {
      console.warn("Hero 3D renderer unavailable.", error);
      return () => {
        isActive = false;
      };
    }

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.92;

    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.cursor = "grab";
    renderer.domElement.style.pointerEvents = "auto";
    renderer.domElement.style.touchAction = "none";

    mount.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = environment;

    const root = new THREE.Group();
    scene.add(root);

    const keyLight = new THREE.DirectionalLight(AFN_LIME_SOFT, 3.6);
    keyLight.position.set(2.2, 3.6, 5.8);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(AFN_LIME, 5.4, 12);
    rimLight.position.set(-2.8, 1.8, 4.6);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xd9e68a, 0.65);
    fillLight.position.set(-1.8, -0.8, 3.5);
    scene.add(fillLight);

    const ambientLight = new THREE.HemisphereLight(AFN_LIME_SOFT, AFN_DARK, 1.18);
    scene.add(ambientLight);

    const brandMetalMaterial = new THREE.MeshPhysicalMaterial({
      color: AFN_OLIVE_METAL,

      emissive: 0x243000,
      emissiveIntensity: 0.16,

      metalness: 1,
      roughness: 0.28,

      clearcoat: 0.72,
      clearcoatRoughness: 0.12,

      envMapIntensity: 1.18,
      reflectivity: 0.72,

      transparent: false,
      opacity: 1,
      depthWrite: true,
    });

    let animationFrame = 0;
    let modelPivot: THREE.Group | null = null;
    let modelRoot: THREE.Object3D | null = null;

    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;

    const dragRotation = new THREE.Vector2(0, 0);
    const targetDragRotation = new THREE.Vector2(0, 0);

    const handlePointerDown = (event: PointerEvent) => {
      isDragging = true;

      lastPointerX = event.clientX;
      lastPointerY = event.clientY;

      renderer.domElement.style.cursor = "grabbing";
      renderer.domElement.setPointerCapture(event.pointerId);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!isDragging) return;

      const deltaX = event.clientX - lastPointerX;
      const deltaY = event.clientY - lastPointerY;

      targetDragRotation.x += deltaY * 0.003;
      targetDragRotation.y += deltaX * 0.003;

      lastPointerX = event.clientX;
      lastPointerY = event.clientY;
    };

    const handlePointerUp = (event: PointerEvent) => {
      isDragging = false;
      renderer.domElement.style.cursor = "grab";

      if (renderer.domElement.hasPointerCapture(event.pointerId)) {
        renderer.domElement.releasePointerCapture(event.pointerId);
      }
    };

    renderer.domElement.addEventListener("pointerdown", handlePointerDown);
    renderer.domElement.addEventListener("pointermove", handlePointerMove);
    renderer.domElement.addEventListener("pointerup", handlePointerUp);
    renderer.domElement.addEventListener("pointercancel", handlePointerUp);

    new GLTFLoader().load(
      MODEL_PATH,
      (gltf) => {
        if (!isActive) return;

        const model = gltf.scene;
        modelRoot = model;

        model.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.material = brandMetalMaterial;
            child.material.vertexColors = false;
            child.material.needsUpdate = true;
            child.castShadow = false;
            child.receiveShadow = false;
          }
        });

        model.updateMatrixWorld(true);

        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());
        const maxAxis = Math.max(size.x, size.y, size.z) || 1;

        model.position.copy(center).multiplyScalar(-1);

        const pivot = new THREE.Group();
        pivot.add(model);

        pivot.scale.setScalar(2.55 / maxAxis);
        pivot.rotation.set(0.16, -0.32, -0.08);

        root.add(pivot);
      pivot.position.x = MODEL_OFFSET_X;
      modelPivot = pivot;
      setModelReady(true);
      },
      undefined,
      (error) => {
        console.warn("Hero 3D model unavailable.", error);
      }
    );

    const resize = () => {
      const width = Math.max(1, mount.clientWidth);
      const height = Math.max(1, mount.clientHeight);

      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const clock = new THREE.Clock();

    const animate = () => {
      resize();

      const elapsed = clock.getElapsedTime();

      dragRotation.lerp(targetDragRotation, 0.08);

      if (modelPivot) {
        const naturalX = Math.sin(elapsed * 0.28) * 0.12;
        const naturalY = elapsed * 0.28;
        const naturalZ = Math.cos(elapsed * 0.22) * 0.08;

        modelPivot.rotation.x = 0.16 + naturalX + dragRotation.x;
        modelPivot.rotation.y = -0.32 + naturalY + dragRotation.y;
        modelPivot.rotation.z = -0.08 + naturalZ;

        modelPivot.position.x = MODEL_OFFSET_X + Math.sin(elapsed * 0.18) * 0.025;
        modelPivot.position.y = Math.cos(elapsed * 0.16) * 0.02;
      }

      renderer.render(scene, camera);
      animationFrame = window.requestAnimationFrame(animate);
    };

    animate();

    return () => {
      isActive = false;
      window.cancelAnimationFrame(animationFrame);

      renderer.domElement.removeEventListener("pointerdown", handlePointerDown);
      renderer.domElement.removeEventListener("pointermove", handlePointerMove);
      renderer.domElement.removeEventListener("pointerup", handlePointerUp);
      renderer.domElement.removeEventListener("pointercancel", handlePointerUp);

      modelRoot?.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.geometry.dispose();
        }
      });

      brandMetalMaterial.dispose();

      scene.environment = null;
      environment.dispose();
      pmremGenerator.dispose();

      renderer.dispose();

      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative size-full pointer-events-auto" aria-label="Logo 3D de AFN girando">
      <div
        aria-hidden="true"
        className={`absolute inset-0 grid place-items-center transition-opacity duration-500 ${modelReady ? "opacity-0" : "opacity-100"}`}
      >
        <div className="relative grid aspect-square w-[min(68%,24rem)] place-items-center rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--color-accent)_14%,transparent)_0%,transparent_68%)]">
          <Image
            src="/generated/brand/afn-isotipo-blanco.svg"
            alt=""
            width={480}
            height={480}
            className="w-full rotate-[-7deg] opacity-95 drop-shadow-[0_2rem_3.5rem_color-mix(in_oklch,var(--color-accent)_38%,transparent)] [filter:sepia(1)_saturate(1.7)_hue-rotate(18deg)_brightness(1.05)]"
          />
        </div>
      </div>
      <div
        ref={mountRef}
        className="absolute inset-0"
      />
    </div>
  );
}
