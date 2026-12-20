"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import * as THREE from "three";
import { useScene3D } from "./Scene3DContext";

interface LetterMeshEntry {
  mesh: THREE.Mesh;
  mat: THREE.MeshPhysicalMaterial;
  edgesMat: THREE.LineBasicMaterial;
  baseX: number;
  idx: number;
}

const stageConfigs = [
  {
    camPos: { x: 0, y: 0.35, z: 12.8 },
    lookAt: { x: 0, y: -0.1, z: 0 },
    activeLetters: ["D", "E1", "M", "I", "T", "E2", "C", "H"],
  },
  {
    camPos: { x: -5.1, y: 0.25, z: 5.2 },
    lookAt: { x: -5.45, y: 0.1, z: 0 },
    activeLetters: ["D"],
  },
  {
    camPos: { x: -3.2, y: 0.2, z: 5.1 },
    lookAt: { x: -3.65, y: 0.1, z: 0 },
    activeLetters: ["E1"],
  },
  {
    camPos: { x: -1.1, y: 0.3, z: 5.4 },
    lookAt: { x: -1.55, y: 0.15, z: 0 },
    activeLetters: ["M"],
  },
  {
    camPos: { x: 0.1, y: 0.25, z: 5.2 },
    lookAt: { x: 0.1, y: 0.15, z: 0 },
    activeLetters: ["I"],
  },
  {
    camPos: { x: 0, y: 1.4, z: 13.5 },
    lookAt: { x: 0, y: -0.2, z: 0 },
    activeLetters: ["D", "E1", "M", "I", "T", "E2", "C", "H"],
  },
];

const PSEUDO_LETTERS = [
  { key: "D", char: "D", accent: true, stage: 1 },
  { key: "E1", char: "E", accent: false, stage: 2 },
  { key: "M", char: "M", accent: true, stage: 3 },
  { key: "I", char: "I", accent: true, stage: 4 },
  { key: "T", char: "T", accent: false, stage: 5 },
  { key: "E2", char: "E", accent: true, stage: 5 },
  { key: "C", char: "C", accent: false, stage: 5 },
  { key: "H", char: "H", accent: true, stage: 5 },
];

function createLetterGeometry(char: string) {
  const extrudeSettings = {
    depth: 0.62,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.055,
    bevelThickness: 0.055,
  };

  const shape = new THREE.Shape();

  switch (char) {
    case "D": {
      shape.moveTo(-0.75, -1.1);
      shape.lineTo(-0.05, -1.1);
      shape.absarc(-0.05, 0, 1.1, -Math.PI / 2, Math.PI / 2, false);
      shape.lineTo(-0.75, 1.1);
      shape.closePath();

      const hole = new THREE.Path();
      hole.moveTo(-0.35, -0.7);
      hole.lineTo(-0.05, -0.7);
      hole.absarc(-0.05, 0, 0.7, -Math.PI / 2, Math.PI / 2, false);
      hole.lineTo(-0.35, 0.7);
      hole.closePath();
      shape.holes.push(hole);
      break;
    }
    case "E": {
      shape.moveTo(-0.65, -1.1);
      shape.lineTo(0.65, -1.1);
      shape.lineTo(0.65, -0.72);
      shape.lineTo(-0.25, -0.72);
      shape.lineTo(-0.25, -0.18);
      shape.lineTo(0.52, -0.18);
      shape.lineTo(0.52, 0.18);
      shape.lineTo(-0.25, 0.18);
      shape.lineTo(-0.25, 0.72);
      shape.lineTo(0.65, 0.72);
      shape.lineTo(0.65, 1.1);
      shape.lineTo(-0.65, 1.1);
      shape.closePath();
      break;
    }
    case "M": {
      shape.moveTo(-0.9, -1.1);
      shape.lineTo(-0.5, -1.1);
      shape.lineTo(-0.5, 0.35);
      shape.lineTo(0, -0.45);
      shape.lineTo(0.5, 0.35);
      shape.lineTo(0.5, -1.1);
      shape.lineTo(0.9, -1.1);
      shape.lineTo(0.9, 1.1);
      shape.lineTo(0.48, 1.1);
      shape.lineTo(0, 0.25);
      shape.lineTo(-0.48, 1.1);
      shape.lineTo(-0.9, 1.1);
      shape.closePath();
      break;
    }
    case "I": {
      shape.moveTo(-0.22, -1.1);
      shape.lineTo(0.22, -1.1);
      shape.lineTo(0.22, 0.52);
      shape.lineTo(-0.22, 0.52);
      shape.closePath();
      break;
    }
    case "T": {
      shape.moveTo(-0.22, -1.1);
      shape.lineTo(0.22, -1.1);
      shape.lineTo(0.22, 0.72);
      shape.lineTo(0.75, 0.72);
      shape.lineTo(0.75, 1.1);
      shape.lineTo(-0.75, 1.1);
      shape.lineTo(-0.75, 0.72);
      shape.lineTo(-0.22, 0.72);
      shape.closePath();
      break;
    }
    case "C": {
      const outerR = 1.1;
      const innerR = 0.7;
      const startAngle = 0.55;
      const endAngle = Math.PI * 2 - 0.55;
      shape.absarc(0.1, 0, outerR, startAngle, endAngle, false);
      shape.absarc(0.1, 0, innerR, endAngle, startAngle, true);
      shape.closePath();
      break;
    }
    case "H": {
      shape.moveTo(-0.7, -1.1);
      shape.lineTo(-0.3, -1.1);
      shape.lineTo(-0.3, -0.18);
      shape.lineTo(0.3, -0.18);
      shape.lineTo(0.3, -1.1);
      shape.lineTo(0.7, -1.1);
      shape.lineTo(0.7, 1.1);
      shape.lineTo(0.3, 1.1);
      shape.lineTo(0.3, 0.18);
      shape.lineTo(-0.3, 0.18);
      shape.lineTo(-0.3, 1.1);
      shape.lineTo(-0.7, 1.1);
      shape.closePath();
      break;
    }
  }

  const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
  geo.center();
  if (char === "I") {
    geo.translate(0, -0.28, 0);
  }
  return geo;
}

export function Scene3DBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pseudoStageRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { is3DEnabled, currentStage, animationPreset } = useScene3D();

  const [readyToMount, setReadyToMount] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  const stageRef = useRef(currentStage);
  const enabledRef = useRef(is3DEnabled);
  const presetRef = useRef(animationPreset);

  useEffect(() => {
    stageRef.current = currentStage;
  }, [currentStage]);

  useEffect(() => {
    enabledRef.current = is3DEnabled;
  }, [is3DEnabled]);

  useEffect(() => {
    presetRef.current = animationPreset;
  }, [animationPreset]);

  // Smooth interactive parallax for CSS Pseudo-3D mode (no React re-render on mouse move!)
  useEffect(() => {
    if (is3DEnabled && !webglFailed) return;
    const stageEl = pseudoStageRef.current;
    if (!stageEl) return;

    const onMove = (e: MouseEvent) => {
      const rx = ((e.clientY / window.innerHeight - 0.5) * -14).toFixed(2);
      const ry = ((e.clientX / window.innerWidth - 0.5) * 18).toFixed(2);
      stageEl.style.setProperty("--p3d-rx", `${rx}deg`);
      stageEl.style.setProperty("--p3d-ry", `${ry}deg`);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [is3DEnabled, webglFailed]);

  // Fast deferred WebGL initialization after first paint
  useEffect(() => {
    if (typeof window === "undefined") return;
    const t = setTimeout(() => setReadyToMount(true), 40);
    return () => clearTimeout(t);
  }, []);

  // FULL CRISP HIGH-CONTRAST WEBGL 3D ENGINE
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !readyToMount) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let animId = 0;

    try {
      const scene = new THREE.Scene();
      // Very subtle distant fog so foreground 3D stays razor-sharp and vivid
      scene.fog = new THREE.FogExp2(0xf8fafc, 0.0085);

      const currentCamPos = new THREE.Vector3(0, 0.35, 12.8);
      const currentLookAt = new THREE.Vector3(0, -0.1, 0);
      const targetLookAt = new THREE.Vector3(0, -0.1, 0);

      const camera = new THREE.PerspectiveCamera(
        44,
        window.innerWidth / window.innerHeight,
        0.1,
        100
      );
      camera.position.copy(currentCamPos);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.18;

      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      // Rich 3-point studio lighting for unmistakable glossy 3D depth
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
      scene.add(ambientLight);

      const hemiLight = new THREE.HemisphereLight(0xffffff, 0x94a3b8, 1.15);
      hemiLight.position.set(0, 12, 0);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
      keyLight.position.set(4, 9, 12);
      scene.add(keyLight);

      const redLight = new THREE.PointLight(0xe60000, 4.2, 34);
      redLight.position.set(-5.5, 3.5, 7.5);
      scene.add(redLight);

      const crimsonLight = new THREE.PointLight(0xff2e2e, 3.4, 30);
      crimsonLight.position.set(6.5, -2.5, 7.5);
      scene.add(crimsonLight);

      const rimLight = new THREE.DirectionalLight(0xffffff, 1.5);
      rimLight.position.set(0, 5, -10);
      scene.add(rimLight);

      // Crisp perspective floor grid
      const gridHelper = new THREE.GridHelper(54, 40, 0xe60000, 0x94a3b8);
      gridHelper.position.y = -2.2;
      if (Array.isArray(gridHelper.material)) {
        gridHelper.material.forEach((m) => {
          m.transparent = true;
          m.opacity = 0.34;
        });
      } else {
        gridHelper.material.transparent = true;
        gridHelper.material.opacity = 0.34;
      }
      scene.add(gridHelper);

      // Ground contact shadow plane under wordmark for strong physical depth
      const shadowGeo = new THREE.PlaneGeometry(18, 4.2);
      const shadowCanvas = document.createElement("canvas");
      shadowCanvas.width = 512;
      shadowCanvas.height = 128;
      const ctx = shadowCanvas.getContext("2d");
      if (ctx) {
        const grad = ctx.createRadialGradient(256, 64, 16, 256, 64, 240);
        grad.addColorStop(0, "rgba(15, 23, 42, 0.28)");
        grad.addColorStop(0.55, "rgba(230, 0, 0, 0.09)");
        grad.addColorStop(1, "rgba(248, 250, 252, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 512, 128);
      }
      const shadowTex = new THREE.CanvasTexture(shadowCanvas);
      const shadowPlane = new THREE.Mesh(
        shadowGeo,
        new THREE.MeshBasicMaterial({
          map: shadowTex,
          transparent: true,
          depthWrite: false,
        })
      );
      shadowPlane.rotation.x = -Math.PI / 2;
      shadowPlane.position.y = -2.18;
      scene.add(shadowPlane);

      // Vivid crisp 3D particles
      const particleCount = 240;
      const pGeo = new THREE.BufferGeometry();
      const pPositions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount * 3; i += 3) {
        pPositions[i] = (Math.random() - 0.5) * 34;
        pPositions[i + 1] = (Math.random() - 0.5) * 16;
        pPositions[i + 2] = (Math.random() - 0.5) * 20;
      }
      pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
      const pMat = new THREE.PointsMaterial({
        color: 0xe60000,
        size: 0.11,
        transparent: true,
        opacity: 0.72,
      });
      const particlesMesh = new THREE.Points(pGeo, pMat);
      scene.add(particlesMesh);

      const wordGroup = new THREE.Group();
      wordGroup.position.y = 0.65;
      scene.add(wordGroup);

      // Floating outer precision halo rings framing DEMITECH
      const frameRing = new THREE.Mesh(
        new THREE.TorusGeometry(8.8, 0.032, 16, 120),
        new THREE.MeshStandardMaterial({
          color: 0xe60000,
          emissive: 0xe60000,
          emissiveIntensity: 0.35,
          metalness: 0.8,
          roughness: 0.2,
          transparent: true,
          opacity: 0.55,
        })
      );
      frameRing.rotation.x = Math.PI / 2.25;
      frameRing.position.z = -1.2;
      wordGroup.add(frameRing);

      const letterSpecs = [
        {
          key: "D",
          char: "D",
          x: -6.15,
          edge: 0xff2e2e,
          body: 0x0f172a,
          emissive: 0x7f1d1d,
        },
        {
          key: "E1",
          char: "E",
          x: -4.25,
          edge: 0xffffff,
          body: 0x1e293b,
          emissive: 0x334155,
        },
        {
          key: "M",
          char: "M",
          x: -2.15,
          edge: 0xff2e2e,
          body: 0xdc0000,
          emissive: 0x991b1b,
        },
        {
          key: "I",
          char: "I",
          x: -0.35,
          edge: 0xffffff,
          body: 0xe60000,
          emissive: 0xb91c1c,
        },
        {
          key: "T",
          char: "T",
          x: 1.15,
          edge: 0x94a3b8,
          body: 0x0f172a,
          emissive: 0x1e293b,
        },
        {
          key: "E2",
          char: "E",
          x: 2.95,
          edge: 0xff2e2e,
          body: 0xdc0000,
          emissive: 0x7f1d1d,
        },
        {
          key: "C",
          char: "C",
          x: 4.75,
          edge: 0x94a3b8,
          body: 0x1e293b,
          emissive: 0x334155,
        },
        {
          key: "H",
          char: "H",
          x: 6.65,
          edge: 0xff2e2e,
          body: 0x0f172a,
          emissive: 0x7f1d1d,
        },
      ];

      const letterMeshes: Record<string, LetterMeshEntry> = {};

      letterSpecs.forEach((item, idx) => {
        const geo = createLetterGeometry(item.char);
        const mat = new THREE.MeshPhysicalMaterial({
          color: item.body,
          emissive: item.emissive,
          emissiveIntensity: 0.22,
          metalness: 0.68,
          roughness: 0.16,
          clearcoat: 1.0,
          clearcoatRoughness: 0.08,
          reflectivity: 0.9,
        });

        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(item.x, 0, 0);

        const edgesGeo = new THREE.EdgesGeometry(geo, 22);
        const edgesMat = new THREE.LineBasicMaterial({
          color: item.edge,
          transparent: true,
          opacity: 0.82,
        });
        const edges = new THREE.LineSegments(edgesGeo, edgesMat);
        mesh.add(edges);

        wordGroup.add(mesh);
        letterMeshes[item.key] = { mesh, mat, edgesMat, baseX: item.x, idx };
      });

      // Sharp, detailed stage props
      const dPropGroup = new THREE.Group();
      dPropGroup.position.set(-6.15, 0, 0);
      const dFrameGeo = new THREE.EdgesGeometry(
        new THREE.BoxGeometry(2.2, 2.8, 0.12)
      );
      const dFrameMat = new THREE.LineBasicMaterial({
        color: 0xe60000,
        transparent: true,
        opacity: 0.92,
      });
      const dFrame1 = new THREE.LineSegments(dFrameGeo, dFrameMat);
      dFrame1.position.set(-0.22, 0.12, -0.65);
      const dFrame2 = new THREE.LineSegments(dFrameGeo, dFrameMat);
      dFrame2.position.set(0.28, -0.14, 0.58);
      dPropGroup.add(dFrame1, dFrame2);
      dPropGroup.scale.set(0.01, 0.01, 0.01);
      wordGroup.add(dPropGroup);

      const ePropGroup = new THREE.Group();
      ePropGroup.position.set(-4.25, 0, 0);
      const eRingGeo = new THREE.TorusGeometry(1.5, 0.04, 16, 72);
      const eRing1 = new THREE.Mesh(
        eRingGeo,
        new THREE.MeshStandardMaterial({
          color: 0x0f172a,
          metalness: 0.8,
          roughness: 0.15,
        })
      );
      eRing1.rotation.x = Math.PI / 3;
      const eRing2 = new THREE.Mesh(
        eRingGeo,
        new THREE.MeshStandardMaterial({
          color: 0xe60000,
          emissive: 0xe60000,
          emissiveIntensity: 0.3,
          metalness: 0.7,
          roughness: 0.2,
        })
      );
      eRing2.rotation.y = Math.PI / 3;
      ePropGroup.add(eRing1, eRing2);
      ePropGroup.scale.set(0.01, 0.01, 0.01);
      wordGroup.add(ePropGroup);

      const mPropGroup = new THREE.Group();
      mPropGroup.position.set(-2.15, -0.95, -0.65);
      [0.8, 1.3, 1.85, 2.45].forEach((h, idx) => {
        const bGeo = new THREE.BoxGeometry(0.3, h, 0.3);
        const bMat = new THREE.MeshPhysicalMaterial({
          color: idx % 2 === 0 ? 0xe60000 : 0x0f172a,
          emissive: idx % 2 === 0 ? 0xff2e2e : 0x0f172a,
          emissiveIntensity: 0.28,
          metalness: 0.55,
          roughness: 0.18,
          clearcoat: 0.9,
        });
        const bar = new THREE.Mesh(bGeo, bMat);
        bar.position.set(-0.62 + idx * 0.44, h / 2, 0);
        mPropGroup.add(bar);
      });
      mPropGroup.scale.set(0.01, 0.01, 0.01);
      wordGroup.add(mPropGroup);

      const iPropGroup = new THREE.Group();
      iPropGroup.position.set(-0.35, 0.85, 0);
      const aiCore = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.38, 1),
        new THREE.MeshStandardMaterial({
          color: 0xe60000,
          emissive: 0xff2e2e,
          emissiveIntensity: 0.65,
          wireframe: true,
        })
      );
      const innerGem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.2, 0),
        new THREE.MeshPhysicalMaterial({
          color: 0xe60000,
          metalness: 0.9,
          roughness: 0.1,
          clearcoat: 1,
        })
      );
      const orbitRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.9, 0.03, 16, 64),
        new THREE.MeshStandardMaterial({
          color: 0x0f172a,
          metalness: 0.8,
          roughness: 0.15,
        })
      );
      orbitRing.rotation.x = Math.PI / 2.4;
      iPropGroup.add(aiCore, innerGem, orbitRing);
      wordGroup.add(iPropGroup);

      let mouseX = 0;
      let mouseY = 0;
      let targetMouseX = 0;
      let targetMouseY = 0;

      const onMouseMove = (e: MouseEvent) => {
        targetMouseX = (e.clientX / window.innerWidth - 0.5) * 1.1;
        targetMouseY = (e.clientY / window.innerHeight - 0.5) * 0.7;
      };

      const onResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer?.setSize(window.innerWidth, window.innerHeight);
        const mobileFactor =
          window.innerWidth < 640 ? 1.55 : window.innerWidth < 1024 ? 1.25 : 1.0;
        stageConfigs[0].camPos.z = 12.8 * mobileFactor;
        stageConfigs[5].camPos.z = 13.5 * mobileFactor;
      };

      onResize();
      window.addEventListener("mousemove", onMouseMove, { passive: true });
      window.addEventListener("resize", onResize, { passive: true });

      const clock = new THREE.Clock();
      const targetScaleVec = new THREE.Vector3();
      const propScaleVec = new THREE.Vector3();

      const animate = () => {
        animId = requestAnimationFrame(animate);
        if (!enabledRef.current || !renderer || document.hidden) return;

        const elapsed = clock.getElapsedTime();
        const st = stageRef.current;
        const preset = presetRef.current;
        const cfg = stageConfigs[st] || stageConfigs[0];

        mouseX += (targetMouseX - mouseX) * 0.06;
        mouseY += (targetMouseY - mouseY) * 0.06;

        const desiredCamX = cfg.camPos.x + mouseX * 0.9;
        const desiredCamY = cfg.camPos.y - mouseY * 0.55;
        const desiredCamZ = cfg.camPos.z;

        currentCamPos.x += (desiredCamX - currentCamPos.x) * 0.07;
        currentCamPos.y += (desiredCamY - currentCamPos.y) * 0.07;
        currentCamPos.z += (desiredCamZ - currentCamPos.z) * 0.07;
        camera.position.copy(currentCamPos);

        targetLookAt.set(cfg.lookAt.x, cfg.lookAt.y, cfg.lookAt.z);
        currentLookAt.lerp(targetLookAt, 0.08);
        camera.lookAt(currentLookAt);

        wordGroup.position.y = 0.65 + Math.sin(elapsed * 1.35) * 0.09;
        wordGroup.rotation.y = mouseX * 0.16;
        frameRing.rotation.z = elapsed * 0.18;

        Object.keys(letterMeshes).forEach((key) => {
          const item = letterMeshes[key];
          const isActive = cfg.activeLetters.includes(key);
          const targetEmissive = isActive
            ? st === 0 || st === 5
              ? 0.24
              : 0.58
            : 0.05;
          const targetEdgeOpacity = isActive ? 0.88 : 0.18;
          const targetScale = isActive && st > 0 && st < 5 ? 1.12 : 1.0;

          item.mat.emissiveIntensity +=
            (targetEmissive - item.mat.emissiveIntensity) * 0.08;
          item.edgesMat.opacity +=
            (targetEdgeOpacity - item.edgesMat.opacity) * 0.08;

          targetScaleVec.set(targetScale, targetScale, targetScale);
          item.mesh.scale.lerp(targetScaleVec, 0.08);

          if (preset === "orbital") {
            item.mesh.position.y =
              Math.sin(elapsed * 2.1 + item.idx * 0.65) * 0.45;
            item.mesh.position.z =
              Math.cos(elapsed * 2.1 + item.idx * 0.65) * 0.45;
            item.mesh.rotation.y = Math.sin(elapsed + item.idx) * 0.24;
            item.mesh.rotation.x = 0;
          } else if (preset === "pulse") {
            const s =
              targetScale + Math.sin(elapsed * 3.2 - item.idx * 0.5) * 0.14;
            item.mesh.scale.set(s, s, s);
            item.mesh.position.y = 0;
            item.mesh.position.z = 0;
            item.mesh.rotation.set(0, 0, 0);
          } else if (preset === "explode") {
            const burst = (Math.sin(elapsed * 1.4) + 1) * 0.5;
            item.mesh.position.x = item.baseX * (1 + burst * 0.28);
            item.mesh.position.z = Math.sin(item.idx * 1.7) * burst * 1.5;
            item.mesh.position.y = Math.cos(item.idx * 2.1) * burst * 0.82;
            item.mesh.rotation.y = burst * 0.42;
          } else if (preset === "flip") {
            item.mesh.position.set(item.baseX, 0, 0);
            item.mesh.rotation.y = elapsed * 1.25 + item.idx * 0.3;
            item.mesh.rotation.x = 0;
          } else if (preset === "crystal") {
            item.mesh.position.x = item.baseX;
            item.mesh.position.y =
              Math.sin(elapsed * 1.4 + item.idx * 0.9) * 0.48;
            item.mesh.position.z = Math.sin(elapsed * 0.9 + item.idx) * 0.32;
            item.mesh.rotation.x = Math.sin(elapsed * 0.7 + item.idx) * 0.2;
            item.mesh.rotation.y = Math.cos(elapsed * 0.7 + item.idx) * 0.2;
          } else {
            item.mesh.position.set(item.baseX, 0, 0);
            item.mesh.rotation.set(0, 0, 0);
          }
        });

        const sD = st === 1 ? 1.05 : 0.01;
        propScaleVec.set(sD, sD, sD);
        dPropGroup.scale.lerp(propScaleVec, 0.09);
        dPropGroup.rotation.y = Math.sin(elapsed * 1.2) * 0.28;

        const sE = st === 2 ? 1.05 : 0.01;
        propScaleVec.set(sE, sE, sE);
        ePropGroup.scale.lerp(propScaleVec, 0.09);
        ePropGroup.rotation.z = elapsed * 0.95;

        const sM = st === 3 ? 1.05 : 0.01;
        propScaleVec.set(sM, sM, sM);
        mPropGroup.scale.lerp(propScaleVec, 0.09);

        const sI = st === 4 ? 1.4 : 0.92;
        propScaleVec.set(sI, sI, sI);
        iPropGroup.scale.lerp(propScaleVec, 0.09);
        iPropGroup.rotation.y = elapsed * 1.45;

        particlesMesh.rotation.y = elapsed * 0.04;

        renderer.render(scene, camera);
      };

      animId = requestAnimationFrame(animate);

      return () => {
        cancelAnimationFrame(animId);
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("resize", onResize);
        scene.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry?.dispose();
            if (Array.isArray(obj.material)) {
              obj.material.forEach((m) => m.dispose());
            } else {
              obj.material?.dispose();
            }
          }
        });
        shadowTex.dispose();
        renderer?.dispose();
      };
    } catch (err) {
      console.warn("WebGL unavailable, switching to Pseudo-3D CSS stage:", err);
      setWebglFailed(true);
    }
  }, [readyToMount]);

  const isHome = pathname === "/" || pathname === "/kho-3d";
  const showWebGL = is3DEnabled && !webglFailed && readyToMount;

  return (
    <>
      {/* MODE 1: CRISP, VIVID WEBGL 3D */}
      <div
        ref={containerRef}
        id="webgl-container"
        className="fixed inset-0 z-0 pointer-events-none transition-opacity duration-500 will-change-[opacity]"
        style={{ opacity: showWebGL ? (isHome ? 1 : 0.28) : 0 }}
      />

      {/* MODE 2: STUNNING CSS PSEUDO-3D STAGE (Zero WebGL, still feels vividly 3D!) */}
      <div
        ref={pseudoStageRef}
        id="pseudo-3d-stage"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden transition-opacity duration-500 will-change-[opacity]"
        style={{
          opacity: showWebGL ? 0 : isHome ? 1 : 0.35,
          background:
            "radial-gradient(circle at 20% 20%, rgba(230,0,0,0.09) 0%, transparent 45%), radial-gradient(circle at 82% 72%, rgba(15,23,42,0.09) 0%, transparent 48%), linear-gradient(180deg, #f8fafc 0%, #eef2f6 55%, #f8fafc 100%)",
        }}
      >
        {/* 3D Perspective Vanishing Floor Grid */}
        <div className="p3d-floor-wrap">
          <div className="p3d-floor-grid" />
        </div>

        {/* Floating Depth Geometric Glass Prisms & Orbit Rings */}
        <div className="p3d-orb p3d-orb-red" />
        <div className="p3d-orb p3d-orb-slate" />
        <div className="p3d-ring p3d-ring-main" />
        <div className="p3d-ring p3d-ring-accent" />
        <div className="p3d-prism p3d-prism-left" />
        <div className="p3d-prism p3d-prism-right" />

        {/* Extruded 3D CSS DEMITECH Typography with Live Mouse Tilt & Stage Highlight */}
        <div className="absolute inset-0 flex items-center justify-center pb-20 sm:pb-24">
          <div className="p3d-scene">
            <div className="p3d-wordmark">
              {PSEUDO_LETTERS.map((ltr, idx) => {
                const isFocused =
                  currentStage === 0 ||
                  currentStage === 5 ||
                  currentStage === ltr.stage;
                return (
                  <span
                    key={ltr.key}
                    className={`p3d-letter ${
                      ltr.accent ? "p3d-letter-red" : "p3d-letter-dark"
                    } ${isFocused ? "p3d-letter-active" : "p3d-letter-dim"}`}
                    style={{
                      animationDelay: `${idx * 0.14}s`,
                    }}
                  >
                    {ltr.char}
                  </span>
                );
              })}
            </div>
            {/* Realistic cast ground shadow */}
            <div className="p3d-wordmark-shadow" />
          </div>
        </div>

        {/* Subtle crisp light sweep */}
        <div className="p3d-sheen" />
      </div>
    </>
  );
}
