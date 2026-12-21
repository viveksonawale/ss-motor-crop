"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export type ExhaustFocusId =
  | "big-bore"
  | "h-pipe"
  | "dyno-bump"
  | "weight-drop"
  | "serviceable"
  | "304-titanium";

interface FocusPreset {
  rotX: number;
  rotY: number;
  zoom: number;
  label: string;
}

const FOCUS_PRESETS: Record<ExhaustFocusId, FocusPreset> = {
  "big-bore": { rotX: 0.2, rotY: -0.52, zoom: 6.2, label: "Big Bore Header & Pie Cut Welds" },
  "h-pipe": { rotX: 0.56, rotY: -0.22, zoom: 5.8, label: "Equalizer Joint & Mid Pipe" },
  "dyno-bump": { rotX: 0.16, rotY: 0.08, zoom: 6.5, label: "Full Flow Collector Path" },
  "weight-drop": { rotX: 0.12, rotY: -0.92, zoom: 6.6, label: "Single Canister Weight Cut" },
  serviceable: { rotX: 0.16, rotY: 0.96, zoom: 5.8, label: "End Cap & DB Killer Extended" },
  "304-titanium": { rotX: 0.26, rotY: 0.36, zoom: 6.1, label: "Brushed 304 SS & Titanium Heat Tint" },
};

function createStudioEnvMap(renderer: THREE.WebGLRenderer): THREE.Texture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const bg = ctx.createLinearGradient(0, 0, 0, 256);
    bg.addColorStop(0, "#2d3038");
    bg.addColorStop(0.35, "#111216");
    bg.addColorStop(0.62, "#24272f");
    bg.addColorStop(1, "#09090c");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 256);

    // Wide crisp overhead softbox strip for clean cylindrical reflections
    const softbox1 = ctx.createLinearGradient(0, 20, 0, 82);
    softbox1.addColorStop(0, "rgba(255,255,255,0)");
    softbox1.addColorStop(0.35, "rgba(255,255,255,0.95)");
    softbox1.addColorStop(0.65, "rgba(235,240,255,0.9)");
    softbox1.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = softbox1;
    ctx.fillRect(80, 20, 352, 62);

    // Secondary crisp horizon reflection strip
    const softbox2 = ctx.createLinearGradient(0, 128, 0, 158);
    softbox2.addColorStop(0, "rgba(255,255,255,0)");
    softbox2.addColorStop(0.5, "rgba(255,255,255,0.52)");
    softbox2.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = softbox2;
    ctx.fillRect(40, 128, 432, 30);

    // Subtle volt bounce from lower right
    const voltGlow = ctx.createRadialGradient(405, 195, 10, 405, 195, 110);
    voltGlow.addColorStop(0, "rgba(229,242,0,0.48)");
    voltGlow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = voltGlow;
    ctx.fillRect(280, 80, 232, 176);

    // Cool blue titanium rim
    const blueRim = ctx.createRadialGradient(95, 110, 8, 95, 110, 105);
    blueRim.addColorStop(0, "rgba(110,155,255,0.48)");
    blueRim.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = blueRim;
    ctx.fillRect(0, 10, 220, 210);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromEquirectangular(tex);
  tex.dispose();
  pmrem.dispose();
  return envRT.texture;
}

function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#c8ccd4";
    ctx.fillRect(0, 0, 512, 256);
    for (let y = 0; y < 256; y++) {
      const shade = 182 + Math.round(Math.sin(y * 1.7) * 14 + Math.cos(y * 4.3) * 8);
      ctx.fillStyle = `rgb(${shade},${shade + 2},${shade + 6})`;
      ctx.fillRect(0, y, 512, 1);
    }
    for (let i = 0; i < 420; i++) {
      const x = (i * 97) % 512;
      const y = (i * 53) % 256;
      const w = 18 + (i % 65);
      ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.16)" : "rgba(40,45,55,0.14)";
      ctx.fillRect(x, y, w, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createHeatTintTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 512, 0);
    grad.addColorStop(0.0, "#c8ccd3");
    grad.addColorStop(0.18, "#d4b46b");
    grad.addColorStop(0.32, "#a86b3a");
    grad.addColorStop(0.48, "#5d3b9e");
    grad.addColorStop(0.66, "#2c5be0");
    grad.addColorStop(0.8, "#6a79d8");
    grad.addColorStop(0.92, "#ccb176");
    grad.addColorStop(1.0, "#c6cbd2");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCarbonTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#16171b";
    ctx.fillRect(0, 0, 128, 128);
    const cell = 8;
    for (let y = 0; y < 128; y += cell) {
      for (let x = 0; x < 128; x += cell) {
        const alt = ((x / cell) + (y / cell)) % 2 === 0;
        const g = ctx.createLinearGradient(x, y, x + cell, y + cell);
        if (alt) {
          g.addColorStop(0, "#3a3d45");
          g.addColorStop(0.5, "#1f2127");
          g.addColorStop(1, "#121316");
        } else {
          g.addColorStop(0, "#121316");
          g.addColorStop(0.5, "#282b32");
          g.addColorStop(1, "#383c44");
        }
        ctx.fillStyle = g;
        ctx.fillRect(x, y, cell, cell);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPerforatedTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 256, 128);
    ctx.fillStyle = "#080808";
    const step = 16;
    for (let y = 8; y < 128; y += step) {
      const offset = ((y / step) % 2) * (step / 2);
      for (let x = 8; x < 256; x += step) {
        ctx.beginPath();
        ctx.arc((x + offset) % 256, y, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createBadgeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, 256, 128);
    // Subtle dark etched shield plate
    ctx.fillStyle = "rgba(18, 20, 24, 0.85)";
    ctx.strokeStyle = "rgba(229, 242, 0, 0.75)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(42, 24);
    ctx.lineTo(94, 24);
    ctx.lineTo(94, 74);
    ctx.lineTo(68, 102);
    ctx.lineTo(42, 74);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#e5f200";
    ctx.font = "900 30px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("SS", 68, 60);

    ctx.fillStyle = "#f4f4ef";
    ctx.font = "800 22px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("SS MOTO", 112, 54);
    ctx.fillStyle = "#a3a3a8";
    ctx.font = "700 13px sans-serif";
    ctx.fillText("304 / TITAN", 112, 78);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createHelicalSpringGeo(
  length: number,
  radius: number,
  turns: number,
  wireRadius: number
): THREE.TubeGeometry {
  const pts: THREE.Vector3[] = [];
  const total = 44;
  pts.push(new THREE.Vector3(-0.08, 0, 0));
  for (let i = 0; i <= total; i++) {
    const t = i / total;
    const angle = t * turns * Math.PI * 2;
    pts.push(
      new THREE.Vector3(
        t * length,
        Math.cos(angle) * radius,
        Math.sin(angle) * radius
      )
    );
  }
  pts.push(new THREE.Vector3(length + 0.08, 0, 0));
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, 64, wireRadius, 8, false);
}

export function Exhaust3DViewer({ activeFocus }: { activeFocus: ExhaustFocusId }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const focusRef = useRef<ExhaustFocusId>(activeFocus);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    focusRef.current = activeFocus;
  }, [activeFocus]);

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
      queueMicrotask(() => setWebglFailed(true));
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 340);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envTex = createStudioEnvMap(renderer);
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 6.2);

    // Studio Lighting Rig
    scene.add(new THREE.AmbientLight(0xffffff, 0.42));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
    keyLight.position.set(4.5, 6.5, 5.5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xb8c8ff, 0.9);
    fillLight.position.set(-5.5, 2.5, 2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x8ea6ff, 1.35);
    rimLight.position.set(-4, 3, -5);
    scene.add(rimLight);

    const voltBounce = new THREE.PointLight(0xe5f200, 1.6, 12);
    voltBounce.position.set(1.5, -2.4, 2.8);
    scene.add(voltBounce);

    // Procedural Textures
    const brushedTex = createBrushedMetalTexture();
    const heatTex = createHeatTintTexture();
    const carbonTex = createCarbonTexture();
    const perfAlphaTex = createPerforatedTexture();
    const badgeTex = createBadgeTexture();

    const textures: THREE.Texture[] = [
      envTex,
      brushedTex,
      heatTex,
      carbonTex,
      perfAlphaTex,
      badgeTex,
    ];

    // PBR Materials
    const headerMat = new THREE.MeshStandardMaterial({
      color: 0xd8dce3,
      map: brushedTex,
      bumpMap: brushedTex,
      bumpScale: 0.012,
      metalness: 0.95,
      roughness: 0.24,
    });

    const heatTintMat = new THREE.MeshStandardMaterial({
      map: heatTex,
      bumpMap: brushedTex,
      bumpScale: 0.01,
      metalness: 0.94,
      roughness: 0.2,
    });

    const weldGoldMat = new THREE.MeshStandardMaterial({
      color: 0xdcb464,
      metalness: 0.95,
      roughness: 0.28,
    });

    const eqStubMat = new THREE.MeshStandardMaterial({
      color: 0xc2c8d2,
      map: brushedTex,
      metalness: 0.93,
      roughness: 0.26,
    });

    const canMat = new THREE.MeshStandardMaterial({
      color: 0xdce0e6,
      map: brushedTex,
      bumpMap: brushedTex,
      bumpScale: 0.016,
      metalness: 0.96,
      roughness: 0.27,
    });

    const strapMat = new THREE.MeshStandardMaterial({
      color: 0xe6eaf0,
      metalness: 0.98,
      roughness: 0.16,
    });

    const carbonMat = new THREE.MeshStandardMaterial({
      map: carbonTex,
      bumpMap: carbonTex,
      bumpScale: 0.018,
      metalness: 0.45,
      roughness: 0.34,
    });

    const dbKillerMat = new THREE.MeshStandardMaterial({
      color: 0x9fa5b0,
      alphaMap: perfAlphaTex,
      transparent: true,
      side: THREE.DoubleSide,
      metalness: 0.88,
      roughness: 0.34,
    });

    const woolMat = new THREE.MeshStandardMaterial({
      color: 0xc6be9d,
      metalness: 0.05,
      roughness: 0.95,
    });

    const badgeMat = new THREE.MeshStandardMaterial({
      map: badgeTex,
      transparent: true,
      metalness: 0.5,
      roughness: 0.38,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });

    const voltRingMat = new THREE.MeshBasicMaterial({ color: 0xe5f200 });

    const disposables: (THREE.BufferGeometry | THREE.Material)[] = [
      headerMat,
      heatTintMat,
      weldGoldMat,
      eqStubMat,
      canMat,
      strapMat,
      carbonMat,
      dbKillerMat,
      woolMat,
      badgeMat,
      voltRingMat,
    ];
    const track = <T extends THREE.BufferGeometry>(g: T): T => {
      disposables.push(g);
      return g;
    };

    // Single Full-System Exhaust Assembly
    const exhaustGroup = new THREE.Group();
    scene.add(exhaustGroup);

    // 1. Big-Bore Mandrel-Bent Single Header Pipe
    const headerCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.35, 0.72, 0.0),
      new THREE.Vector3(-2.52, 0.12, 0.0),
      new THREE.Vector3(-2.08, -0.52, 0.0),
      new THREE.Vector3(-1.25, -0.66, 0.0),
      new THREE.Vector3(-0.35, -0.56, 0.0),
      new THREE.Vector3(0.28, -0.34, 0.0),
    ]);
    const headerGeo = track(new THREE.TubeGeometry(headerCurve, 72, 0.165, 28, false));
    exhaustGroup.add(new THREE.Mesh(headerGeo, headerMat));

    // Inner dark bore shadow inside flange port
    const portBore = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.13, 0.13, 0.12, 24)),
      new THREE.MeshBasicMaterial({ color: 0x050507 })
    );
    disposables.push(portBore.material);
    portBore.position.set(-2.35, 0.73, 0);
    portBore.rotation.z = 0.2;
    exhaustGroup.add(portBore);

    // CNC Engine Port Flange + 2 Hex Mounting Studs
    const flangeShape = new THREE.Shape();
    flangeShape.absellipse(0, 0, 0.36, 0.25, 0, Math.PI * 2, false, 0);
    const boreHole = new THREE.Path();
    boreHole.absarc(0, 0, 0.168, 0, Math.PI * 2, true);
    flangeShape.holes.push(boreHole);
    const boltHole1 = new THREE.Path();
    boltHole1.absarc(-0.27, 0, 0.04, 0, Math.PI * 2, true);
    flangeShape.holes.push(boltHole1);
    const boltHole2 = new THREE.Path();
    boltHole2.absarc(0.27, 0, 0.04, 0, Math.PI * 2, true);
    flangeShape.holes.push(boltHole2);

    const flangeGeo = track(
      new THREE.ExtrudeGeometry(flangeShape, {
        depth: 0.08,
        bevelEnabled: true,
        bevelThickness: 0.015,
        bevelSize: 0.012,
        bevelSegments: 2,
      })
    );
    flangeGeo.center();
    const flangeMesh = new THREE.Mesh(flangeGeo, strapMat);
    flangeMesh.position.set(-2.35, 0.74, 0);
    flangeMesh.rotation.x = Math.PI / 2;
    flangeMesh.rotation.y = 0.22;
    exhaustGroup.add(flangeMesh);

    // 2. Heat-Tinted Pie-Cut Section + Individual TIG Weld Beads
    for (let i = 0; i < 9; i++) {
      const t = 0.06 + i * 0.048;
      const pt = headerCurve.getPoint(t);
      const tangent = headerCurve.getTangent(t);
      const seg = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.172, 0.172, 0.095, 28)),
        heatTintMat
      );
      seg.position.copy(pt);
      seg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent);
      exhaustGroup.add(seg);

      const weldBead = new THREE.Mesh(
        track(new THREE.TorusGeometry(0.176, 0.014, 12, 28)),
        weldGoldMat
      );
      weldBead.position.copy(pt);
      weldBead.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tangent);
      exhaustGroup.add(weldBead);
    }

    // O2 / Lambda Sensor Bung welded near header collector
    const o2Pt = headerCurve.getPoint(0.56);
    const o2Bung = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.055, 0.065, 0.14, 18)),
      strapMat
    );
    o2Bung.position.set(o2Pt.x, o2Pt.y + 0.19, o2Pt.z + 0.05);
    o2Bung.rotation.x = 0.28;
    exhaustGroup.add(o2Bung);
    const o2Cap = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.048, 0.048, 0.05, 6)),
      weldGoldMat
    );
    o2Cap.position.set(o2Pt.x, o2Pt.y + 0.265, o2Pt.z + 0.072);
    o2Cap.rotation.x = 0.28;
    exhaustGroup.add(o2Cap);

    // 3. Tuned H-Pipe Equalizer Port / Crossover Stub (highlighted on Point 02)
    const eqPt = headerCurve.getPoint(0.46);
    const eqGroup = new THREE.Group();
    eqGroup.position.copy(eqPt);
    const eqStub = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.11, 0.12, 0.56, 24)),
      eqStubMat
    );
    eqStub.rotation.x = Math.PI / 2;
    eqStub.position.set(0, 0, -0.28);
    eqGroup.add(eqStub);

    const eqCollar = new THREE.Mesh(
      track(new THREE.TorusGeometry(0.118, 0.018, 10, 24)),
      weldGoldMat
    );
    eqCollar.position.set(0, 0, -0.17);
    eqGroup.add(eqCollar);

    const eqFlange = new THREE.Mesh(
      track(new THREE.TorusGeometry(0.122, 0.016, 10, 24)),
      strapMat
    );
    eqFlange.position.set(0, 0, -0.55);
    eqGroup.add(eqFlange);
    exhaustGroup.add(eqGroup);

    // 4. Stepped Slip-Joint Collector Sleeve
    const jointPt = headerCurve.getPoint(0.95);
    const jointTan = headerCurve.getTangent(0.95);
    const slipJoint = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.188, 0.182, 0.24, 32)),
      heatTintMat
    );
    slipJoint.position.copy(jointPt);
    slipJoint.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), jointTan);
    exhaustGroup.add(slipJoint);

    // 5. Main Single Conical Megaphone Silencer Assembly
    const canGroup = new THREE.Group();
    canGroup.position.set(0.28, -0.34, 0);
    canGroup.rotation.z = 0.27;
    exhaustGroup.add(canGroup);

    // Outer conical stainless/titanium body
    const outerProfile = [
      new THREE.Vector2(0.185, 0.0),
      new THREE.Vector2(0.205, 0.08),
      new THREE.Vector2(0.39, 1.56),
      new THREE.Vector2(0.39, 1.62),
      new THREE.Vector2(0.355, 1.62),
      new THREE.Vector2(0.19, 0.12),
    ];
    const outerCanGeo = track(new THREE.LatheGeometry(outerProfile, 48));
    outerCanGeo.rotateZ(-Math.PI / 2);
    canGroup.add(new THREE.Mesh(outerCanGeo, canMat));

    // Internal acoustic fiberglass wool ring visible when opened
    const woolRing = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.32, 0.3, 0.5, 32, 1, true)),
      woolMat
    );
    woolRing.rotation.z = -Math.PI / 2;
    woolRing.position.set(1.32, 0, 0);
    canGroup.add(woolRing);

    // Inner perforated straight-through core tube
    const innerCore = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.165, 0.165, 1.48, 28, 1, true)),
      dbKillerMat
    );
    innerCore.rotation.z = -Math.PI / 2;
    innerCore.position.set(0.84, 0, 0);
    canGroup.add(innerCore);

    // Front & Rear Riveted Retaining Straps with 12 Dome Rivets each
    const rivetGeo = track(new THREE.SphereGeometry(0.02, 10, 10));
    const addStrap = (xPos: number, radius: number) => {
      const strap = new THREE.Mesh(
        track(new THREE.CylinderGeometry(radius + 0.012, radius + 0.008, 0.095, 42, 1, true)),
        strapMat
      );
      strap.rotation.z = -Math.PI / 2;
      strap.position.set(xPos, 0, 0);
      canGroup.add(strap);

      const weld = new THREE.Mesh(
        track(new THREE.TorusGeometry(radius + 0.01, 0.01, 10, 36)),
        weldGoldMat
      );
      weld.rotation.y = Math.PI / 2;
      weld.position.set(xPos - 0.048, 0, 0);
      canGroup.add(weld);

      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const rivet = new THREE.Mesh(rivetGeo, strapMat);
        rivet.position.set(
          xPos,
          Math.cos(a) * (radius + 0.016),
          Math.sin(a) * (radius + 0.016)
        );
        canGroup.add(rivet);
      }
    };
    addStrap(0.12, 0.212);
    addStrap(1.54, 0.388);

    // 2 Helical Exhaust Retention Springs (top & bottom of slip-joint)
    const springGeo = track(createHelicalSpringGeo(0.36, 0.032, 8, 0.009));
    for (const ySign of [1, -1]) {
      const springMesh = new THREE.Mesh(springGeo, strapMat);
      springMesh.position.set(-0.24, ySign * 0.23, 0.05);
      springMesh.rotation.z = ySign * 0.06;
      canGroup.add(springMesh);

      const loop1 = new THREE.Mesh(
        track(new THREE.TorusGeometry(0.025, 0.007, 8, 16)),
        weldGoldMat
      );
      loop1.position.set(-0.26, ySign * 0.2, 0.05);
      canGroup.add(loop1);

      const loop2 = new THREE.Mesh(
        track(new THREE.TorusGeometry(0.025, 0.007, 8, 16)),
        weldGoldMat
      );
      loop2.position.set(0.14, ySign * 0.24, 0.05);
      canGroup.add(loop2);
    }

    // Precision CNC Billet Mounting Bracket with Lightening Hole
    const brkShape = new THREE.Shape();
    brkShape.moveTo(-0.18, 0);
    brkShape.lineTo(0.18, 0);
    brkShape.lineTo(0.11, 0.34);
    brkShape.quadraticCurveTo(0, 0.43, -0.11, 0.34);
    brkShape.closePath();
    const mountHole = new THREE.Path();
    mountHole.absarc(0, 0.27, 0.06, 0, Math.PI * 2, true);
    brkShape.holes.push(mountHole);
    const brkGeo = track(
      new THREE.ExtrudeGeometry(brkShape, {
        depth: 0.055,
        bevelEnabled: true,
        bevelThickness: 0.01,
        bevelSize: 0.01,
        bevelSegments: 2,
      })
    );
    brkGeo.center();
    const brkMesh = new THREE.Mesh(brkGeo, strapMat);
    brkMesh.position.set(0.95, 0.44, 0);
    canGroup.add(brkMesh);

    // SS Motocorp Shield Plate curved slightly along front face of canister
    const badgeGeo = track(
      new THREE.CylinderGeometry(0.325, 0.285, 0.38, 24, 1, true, Math.PI * 0.36, 0.85)
    );
    badgeGeo.rotateZ(-Math.PI / 2);
    const badgeMesh = new THREE.Mesh(badgeGeo, badgeMat);
    badgeMesh.position.set(0.92, 0, 0);
    badgeMesh.scale.set(1, 1.03, 1.03);
    canGroup.add(badgeMesh);

    // 6. Slide-Out Forged Carbon End Cap + Socket Allen Bolts
    const endCapGroup = new THREE.Group();
    const carbonCapGeo = track(
      new THREE.CylinderGeometry(0.305, 0.398, 0.34, 40, 1, false)
    );
    carbonCapGeo.rotateZ(-Math.PI / 2);
    const carbonCapMesh = new THREE.Mesh(carbonCapGeo, carbonMat);
    carbonCapMesh.position.set(1.78, 0, 0);
    endCapGroup.add(carbonCapMesh);

    // Inner metallic outlet lip
    const outletLip = new THREE.Mesh(
      track(new THREE.TorusGeometry(0.215, 0.028, 12, 32)),
      strapMat
    );
    outletLip.rotation.y = Math.PI / 2;
    outletLip.position.set(1.94, 0, 0);
    endCapGroup.add(outletLip);

    // 6 Serviceable Socket Allen Bolts around end cap collar
    const hexBoltGeo = track(new THREE.CylinderGeometry(0.028, 0.028, 0.045, 6));
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const bolt = new THREE.Mesh(hexBoltGeo, strapMat);
      bolt.position.set(1.66, Math.cos(a) * 0.382, Math.sin(a) * 0.382);
      bolt.rotation.x = a;
      endCapGroup.add(bolt);
    }
    canGroup.add(endCapGroup);

    // 7. Removable Perforated DB-Killer Baffle Tube
    const dbKillerGroup = new THREE.Group();
    const dbTube = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.145, 0.145, 0.88, 28, 1, true)),
      dbKillerMat
    );
    dbTube.rotation.z = -Math.PI / 2;
    dbTube.position.set(1.48, 0, 0);
    dbKillerGroup.add(dbTube);

    const dbTipRing = new THREE.Mesh(
      track(new THREE.TorusGeometry(0.148, 0.022, 12, 28)),
      strapMat
    );
    dbTipRing.rotation.y = Math.PI / 2;
    dbTipRing.position.set(1.91, 0, 0);
    dbKillerGroup.add(dbTipRing);

    const dbVoltAccent = new THREE.Mesh(
      track(new THREE.TorusGeometry(0.118, 0.011, 8, 24)),
      voltRingMat
    );
    dbVoltAccent.rotation.y = Math.PI / 2;
    dbVoltAccent.position.set(1.93, 0, 0);
    dbKillerGroup.add(dbVoltAccent);

    canGroup.add(dbKillerGroup);

    // Initial placement
    exhaustGroup.position.set(0.05, 0.04, 0);
    exhaustGroup.rotation.set(0.2, -0.52, 0);

    // Smooth Drag-to-Orbit controls
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let dragOffsetX = 0;
    let dragOffsetY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      dragOffsetY += dx * 0.008;
      dragOffsetX = Math.max(-0.6, Math.min(0.85, dragOffsetX + dy * 0.006));
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.style.cursor = "grab";
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const onResize = () => {
      if (!container) return;
      const nw = Math.max(container.clientWidth, 260);
      const nh = Math.max(container.clientHeight, 320);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    let raf = 0;
    let t = 0;
    const voltEmissive = new THREE.Color(0xe5f200);
    const baseEmissive = new THREE.Color(0x000000);

    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (!isVisible) return;

      t += prefersReducedMotion ? 0 : 0.012;
      const active = focusRef.current;
      const preset = FOCUS_PRESETS[active];

      const idleDrift = prefersReducedMotion || isDragging ? 0 : Math.sin(t) * 0.08;
      exhaustGroup.rotation.x += (preset.rotX + dragOffsetX - exhaustGroup.rotation.x) * 0.06;
      exhaustGroup.rotation.y += (preset.rotY + dragOffsetY + idleDrift - exhaustGroup.rotation.y) * 0.06;
      camera.position.z += (preset.zoom - camera.position.z) * 0.06;

      // Explode openable carbon end-cap & DB-killer baffle when "serviceable" is active
      const targetCapX = active === "serviceable" ? 0.36 : 0;
      const targetDbX = active === "serviceable" ? 0.92 : 0;
      endCapGroup.position.x += (targetCapX - endCapGroup.position.x) * 0.08;
      dbKillerGroup.position.x += (targetDbX - dbKillerGroup.position.x) * 0.08;

      // Subtle Volt emissive highlight on active sub-assembly
      const pulse = 0.28 + Math.sin(t * 2.5) * 0.14;
      headerMat.emissive.lerp(
        active === "big-bore" || active === "dyno-bump" ? voltEmissive : baseEmissive,
        0.08
      );
      headerMat.emissiveIntensity =
        active === "big-bore" || active === "dyno-bump" ? pulse * 0.48 : 0;

      eqStubMat.emissive.lerp(active === "h-pipe" ? voltEmissive : baseEmissive, 0.08);
      eqStubMat.emissiveIntensity = active === "h-pipe" ? pulse * 0.9 : 0;

      canMat.emissive.lerp(
        active === "weight-drop" ? voltEmissive : baseEmissive,
        0.08
      );
      canMat.emissiveIntensity = active === "weight-drop" ? pulse * 0.38 : 0;

      heatTintMat.emissive.lerp(
        active === "304-titanium" ? voltEmissive : baseEmissive,
        0.08
      );
      heatTintMat.emissiveIntensity = active === "304-titanium" ? pulse * 0.4 : 0;

      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      for (const tex of textures) tex.dispose();
      for (const item of disposables) item.dispose();
      renderer.dispose();
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="relative h-[380px] sm:h-[460px] w-full flex items-center justify-center">
        <Image
          src="/images/generated/titan-2x2-cutout.png"
          alt="SS Motocorp Single Performance Exhaust System"
          fill
          sizes="(max-width: 1024px) 92vw, 580px"
          className="object-contain p-6"
        />
      </div>
    );
  }

  return (
    <div className="relative w-full">
      <div
        ref={containerRef}
        className="h-[380px] sm:h-[470px] lg:h-[530px] w-full touch-pan-y"
        aria-label="Interactive 3D SS Motocorp Detailed Single Exhaust Model"
      />
      <div className="pointer-events-none flex items-center justify-between px-5 pb-4 pt-1 font-mono-tabular text-[11px] uppercase tracking-[0.12em]">
        <span className="text-[#e5f200]">{FOCUS_PRESETS[activeFocus].label}</span>
        <span className="text-[#a3a3a8]">Drag to rotate 3D</span>
      </div>
    </div>
  );
}
