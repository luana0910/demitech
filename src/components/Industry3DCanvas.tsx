"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  Building2,
  Cpu,
  Globe2,
  ShoppingBag,
  Sparkles,
  Wand2,
} from "lucide-react";
import type { IndustryTemplateId } from "@/lib/effects-catalog";
import { useScene3D } from "./Scene3DContext";

export type { IndustryTemplateId };

const pseudoMeta: Record<
  IndustryTemplateId,
  { label: string; sub: string; icon: React.ComponentType<{ className?: string }> }
> = {
  fashion: { label: "SNEAKER 3D", sub: "Lookbook & Showcase", icon: ShoppingBag },
  travel: { label: "GLOBE 3D", sub: "Quỹ đạo hành trình", icon: Globe2 },
  realestate: { label: "TOWER 3D", sub: "Kiến trúc Blueprint", icon: Building2 },
  beauty: { label: "SERUM 3D", sub: "Crystal Halo", icon: Wand2 },
  logo: { label: "LOGO 3D", sub: "Emblem & Particles", icon: Sparkles },
  tech: { label: "AI CORE 3D", sub: "Neural & Growth Bars", icon: Cpu },
};

export function Industry3DCanvas({
  templateId,
  particleDensity = "medium",
}: {
  templateId: IndustryTemplateId;
  particleDensity?: "low" | "medium" | "high";
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const { is3DEnabled } = useScene3D();

  useEffect(() => {
    if (!is3DEnabled) return;
    const container = mountRef.current;
    if (!container) return;

    let animId = 0;
    let renderer: THREE.WebGLRenderer | null = null;

    try {
      const width = container.clientWidth || 500;
      const height = container.clientHeight || 320;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0.65, 5.0);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.18;
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      // Rich crisp 3-point lighting
      const ambient = new THREE.AmbientLight(0xffffff, 0.95);
      scene.add(ambient);

      const hemi = new THREE.HemisphereLight(0xffffff, 0x94a3b8, 1.0);
      scene.add(hemi);

      const dirLight = new THREE.DirectionalLight(0xffffff, 2.1);
      dirLight.position.set(4, 7, 6);
      scene.add(dirLight);

      const redLight = new THREE.PointLight(0xe60000, 3.6, 18);
      redLight.position.set(-3.2, 2.2, 4.2);
      scene.add(redLight);

      const rimLight = new THREE.DirectionalLight(0xffffff, 1.4);
      rimLight.position.set(-2, 3, -5);
      scene.add(rimLight);

      const mainGroup = new THREE.Group();
      scene.add(mainGroup);

      if (templateId === "fashion") {
        const sole = new THREE.Mesh(
          new THREE.BoxGeometry(2.25, 0.34, 0.95),
          new THREE.MeshPhysicalMaterial({
            color: 0xffffff,
            roughness: 0.18,
            metalness: 0.15,
            clearcoat: 0.8,
          })
        );
        sole.position.y = -0.35;

        const upper = new THREE.Mesh(
          new THREE.BoxGeometry(1.78, 0.68, 0.86),
          new THREE.MeshPhysicalMaterial({
            color: 0xe60000,
            roughness: 0.2,
            metalness: 0.55,
            clearcoat: 1,
          })
        );
        upper.position.set(-0.1, 0.14, 0);

        const collar = new THREE.Mesh(
          new THREE.CylinderGeometry(0.43, 0.48, 0.56, 28),
          new THREE.MeshPhysicalMaterial({
            color: 0x0f172a,
            roughness: 0.2,
            metalness: 0.65,
            clearcoat: 1,
          })
        );
        collar.position.set(-0.52, 0.58, 0);

        const pedestalRing = new THREE.Mesh(
          new THREE.TorusGeometry(1.72, 0.036, 16, 72),
          new THREE.MeshStandardMaterial({
            color: 0xe60000,
            emissive: 0xe60000,
            emissiveIntensity: 0.35,
            metalness: 0.8,
            roughness: 0.2,
          })
        );
        pedestalRing.rotation.x = Math.PI / 2.2;
        pedestalRing.position.y = -0.78;

        mainGroup.add(sole, upper, collar, pedestalRing);
      } else if (templateId === "travel") {
        const globe = new THREE.Mesh(
          new THREE.SphereGeometry(1.18, 28, 28),
          new THREE.MeshStandardMaterial({
            color: 0x0f172a,
            wireframe: true,
            transparent: true,
            opacity: 0.62,
          })
        );
        const innerCore = new THREE.Mesh(
          new THREE.SphereGeometry(0.96, 28, 28),
          new THREE.MeshPhysicalMaterial({
            color: 0xf8fafc,
            emissive: 0xe60000,
            emissiveIntensity: 0.14,
            roughness: 0.2,
            clearcoat: 0.9,
          })
        );

        const flightOrbit1 = new THREE.Mesh(
          new THREE.TorusGeometry(1.58, 0.034, 16, 72),
          new THREE.MeshStandardMaterial({
            color: 0xe60000,
            emissive: 0xe60000,
            emissiveIntensity: 0.35,
          })
        );
        flightOrbit1.rotation.x = Math.PI / 3;

        const flightOrbit2 = new THREE.Mesh(
          new THREE.TorusGeometry(1.78, 0.026, 14, 64),
          new THREE.MeshStandardMaterial({
            color: 0x0f172a,
            metalness: 0.75,
            roughness: 0.2,
          })
        );
        flightOrbit2.rotation.y = Math.PI / 4;
        flightOrbit2.rotation.x = -Math.PI / 5;

        const pin = new THREE.Mesh(
          new THREE.ConeGeometry(0.16, 0.38, 16),
          new THREE.MeshStandardMaterial({
            color: 0xe60000,
            emissive: 0xff2e2e,
            emissiveIntensity: 0.55,
          })
        );
        pin.position.set(1.58, 0, 0);
        pin.rotation.z = Math.PI / 2;
        flightOrbit1.add(pin);

        mainGroup.add(globe, innerCore, flightOrbit1, flightOrbit2);
      } else if (templateId === "realestate") {
        const base = new THREE.Mesh(
          new THREE.BoxGeometry(2.5, 0.16, 2.5),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.3, roughness: 0.3 })
        );
        base.position.y = -0.95;

        const tower1 = new THREE.Mesh(
          new THREE.BoxGeometry(0.88, 2.05, 0.88),
          new THREE.MeshPhysicalMaterial({
            color: 0x0f172a,
            metalness: 0.78,
            roughness: 0.16,
            clearcoat: 1,
          })
        );
        tower1.position.set(-0.36, 0.06, 0.16);

        const tower2 = new THREE.Mesh(
          new THREE.BoxGeometry(0.72, 1.48, 0.72),
          new THREE.MeshPhysicalMaterial({
            color: 0xe60000,
            metalness: 0.6,
            roughness: 0.18,
            clearcoat: 1,
          })
        );
        tower2.position.set(0.52, -0.22, -0.22);

        const wire = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(1.96, 2.26, 1.96)),
          new THREE.LineBasicMaterial({
            color: 0xe60000,
            transparent: true,
            opacity: 0.68,
          })
        );
        wire.position.y = 0.12;

        mainGroup.add(base, tower1, tower2, wire);
      } else if (templateId === "beauty") {
        const bottle = new THREE.Mesh(
          new THREE.CylinderGeometry(0.62, 0.68, 1.48, 36),
          new THREE.MeshPhysicalMaterial({
            color: 0xffffff,
            metalness: 0.25,
            roughness: 0.08,
            clearcoat: 1,
            transparent: true,
            opacity: 0.92,
          })
        );
        bottle.position.y = -0.15;

        const cap = new THREE.Mesh(
          new THREE.CylinderGeometry(0.29, 0.33, 0.56, 28),
          new THREE.MeshPhysicalMaterial({
            color: 0xe60000,
            metalness: 0.8,
            roughness: 0.14,
            clearcoat: 1,
          })
        );
        cap.position.y = 0.86;

        const halo = new THREE.Mesh(
          new THREE.TorusGeometry(1.38, 0.032, 16, 72),
          new THREE.MeshStandardMaterial({
            color: 0xe60000,
            emissive: 0xff2e2e,
            emissiveIntensity: 0.4,
          })
        );
        halo.rotation.x = Math.PI / 2.5;

        mainGroup.add(bottle, cap, halo);
      } else if (templateId === "logo") {
        const torus1 = new THREE.Mesh(
          new THREE.TorusKnotGeometry(0.8, 0.22, 96, 18),
          new THREE.MeshPhysicalMaterial({
            color: 0x0f172a,
            emissive: 0xe60000,
            emissiveIntensity: 0.25,
            metalness: 0.85,
            roughness: 0.14,
            clearcoat: 1,
          })
        );
        const outerRing = new THREE.Mesh(
          new THREE.TorusGeometry(1.52, 0.032, 16, 72),
          new THREE.MeshStandardMaterial({
            color: 0xe60000,
            emissive: 0xe60000,
            emissiveIntensity: 0.35,
          })
        );
        outerRing.rotation.x = Math.PI / 3;
        mainGroup.add(torus1, outerRing);
      } else {
        const core = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.88, 1),
          new THREE.MeshStandardMaterial({
            color: 0xe60000,
            emissive: 0xe60000,
            emissiveIntensity: 0.3,
            wireframe: true,
          })
        );
        core.position.y = 0.25;

        [-0.8, -0.3, 0.2, 0.7].forEach((x, idx) => {
          const h = 0.48 + idx * 0.3;
          const bar = new THREE.Mesh(
            new THREE.BoxGeometry(0.26, h, 0.26),
            new THREE.MeshPhysicalMaterial({
              color: idx % 2 === 0 ? 0x0f172a : 0xe60000,
              metalness: 0.6,
              roughness: 0.18,
              clearcoat: 1,
            })
          );
          bar.position.set(x, -1.0 + h / 2, 0.68);
          mainGroup.add(bar);
        });

        mainGroup.add(core);
      }

      const count =
        particleDensity === "high" ? 240 : particleDensity === "low" ? 65 : 140;
      const pGeo = new THREE.BufferGeometry();
      const pPos = new Float32Array(count * 3);
      for (let i = 0; i < count * 3; i += 3) {
        pPos[i] = (Math.random() - 0.5) * 8;
        pPos[i + 1] = (Math.random() - 0.5) * 5;
        pPos[i + 2] = (Math.random() - 0.5) * 5;
      }
      pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
      const pMat = new THREE.PointsMaterial({
        color: 0xe60000,
        size: 0.08,
        transparent: true,
        opacity: 0.75,
      });
      const particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);

      let mouseX = 0;
      let mouseY = 0;
      const onPointerMove = (e: MouseEvent) => {
        const rect = container.getBoundingClientRect();
        mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 1.2;
        mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.8;
      };
      container.addEventListener("mousemove", onPointerMove, { passive: true });

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 500;
        const h = container.clientHeight || 320;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener("resize", onResize, { passive: true });

      const clock = new THREE.Clock();
      const animate = () => {
        animId = requestAnimationFrame(animate);
        if (!renderer || document.hidden) return;

        const t = clock.getElapsedTime();
        mainGroup.rotation.y = t * 0.55 + mouseX * 0.6;
        mainGroup.rotation.x = Math.sin(t * 0.7) * 0.12 + mouseY * 0.3;
        mainGroup.position.y = Math.sin(t * 1.5) * 0.1;

        particles.rotation.y = -t * 0.12;
        particles.rotation.x = t * 0.05;

        renderer.render(scene, camera);
      };
      animId = requestAnimationFrame(animate);

      return () => {
        cancelAnimationFrame(animId);
        container.removeEventListener("mousemove", onPointerMove);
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
        renderer?.dispose();
      };
    } catch {
      // Safe fallback handled below
    }
  }, [templateId, particleDensity, is3DEnabled]);

  if (!is3DEnabled) {
    const info = pseudoMeta[templateId];
    const Icon = info.icon;
    return (
      <div className="w-full h-[280px] sm:h-[320px] rounded-2xl relative overflow-hidden border border-slate-200 flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-red-50/70">
        <div className="p3d-floor-wrap opacity-60">
          <div className="p3d-floor-grid" />
        </div>
        <div className="relative z-10 flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-24 h-24 rounded-3xl bg-white border border-brandRed/30 shadow-[0_20px_50px_rgba(230,0,0,0.22),0_8px_0_#e60000] flex items-center justify-center transform rotate-x-12 -rotate-y-12 hover:scale-105 transition-transform">
              <Icon className="w-11 h-11 text-brandRed" />
            </div>
            <div className="absolute -inset-4 rounded-full border border-dashed border-brandRed/40 animate-[spin_14s_linear_infinite]" />
          </div>
          <div className="text-center">
            <div className="font-display font-bold text-lg text-slate-900 tracking-wider">
              {info.label}
            </div>
            <div className="font-mono text-[11px] text-slate-500">
              {info.sub} • Chế độ giả lập 3D
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="w-full h-[280px] sm:h-[320px] rounded-2xl bg-gradient-to-br from-slate-100 via-white to-red-50/50 border border-slate-200 overflow-hidden cursor-grab active:cursor-grabbing shadow-inner"
    />
  );
}
