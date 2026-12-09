import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Cpu,
  FolderGit2,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  CERTIFICATIONS,
  MARQUEE_ROW_ONE,
  MARQUEE_ROW_TWO,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/resume';
import { useSmoothScroll } from './SmoothScrollContext';

type OrbitCategory = 'All' | 'Frontend' | 'Backend' | 'Cloud' | 'Data & AI';

interface TechNodeSpec {
  id: string;
  label: string;
  short: string;
  accent: string;
  category: Exclude<OrbitCategory, 'All'>;
  queryMatch: string[];
}

const TECH_NODES: TechNodeSpec[] = [
  { id: 'react', label: 'React.js', short: 'React', accent: '#38bdf8', category: 'Frontend', queryMatch: ['react'] },
  { id: 'next', label: 'Next.js', short: 'Next.js', accent: '#f3eff8', category: 'Frontend', queryMatch: ['next'] },
  { id: 'ts', label: 'Tailwind & UI', short: 'UI/TW', accent: '#c2a4ff', category: 'Frontend', queryMatch: ['tailwind', 'front-end', 'vite'] },
  { id: 'js', label: 'JavaScript', short: 'JS', accent: '#facc15', category: 'Frontend', queryMatch: ['javascript', 'react'] },
  { id: 'java', label: 'Java 17', short: 'Java', accent: '#fb923c', category: 'Backend', queryMatch: ['java'] },
  { id: 'spring', label: 'Spring Boot 3', short: 'Spring', accent: '#4ade80', category: 'Backend', queryMatch: ['spring'] },
  { id: 'node', label: 'Node & Express', short: 'Node', accent: '#22c55e', category: 'Backend', queryMatch: ['node', 'express', 'socket'] },
  { id: 'jwt', label: 'Spring Security / JWT', short: 'JWT', accent: '#f472b6', category: 'Backend', queryMatch: ['jwt', 'security'] },
  { id: 'postgres', label: 'PostgreSQL', short: 'PGSQL', accent: '#60a5fa', category: 'Backend', queryMatch: ['postgresql'] },
  { id: 'mongo', label: 'MongoDB', short: 'Mongo', accent: '#34d399', category: 'Backend', queryMatch: ['mongo'] },
  { id: 'mysql', label: 'MySQL 8', short: 'MySQL', accent: '#38bdf8', category: 'Backend', queryMatch: ['mysql'] },
  { id: 'aws', label: 'AWS Certified', short: 'AWS', accent: '#ff9900', category: 'Cloud', queryMatch: ['aws', 'cloud'] },
  { id: 'azure', label: 'Microsoft Azure', short: 'Azure', accent: '#38bdf8', category: 'Cloud', queryMatch: ['azure'] },
  { id: 'docker', label: 'Docker & K8s', short: 'Docker', accent: '#0ea5e9', category: 'Cloud', queryMatch: ['docker', 'kubernetes', 'terraform'] },
  { id: 'python', label: 'Python & AI', short: 'Python', accent: '#fde047', category: 'Data & AI', queryMatch: ['python', 'ai', 'agent', 'review'] },
  { id: 'cyber', label: 'Cyber & Analytics', short: 'Cyber', accent: '#c2a4ff', category: 'Data & AI', queryMatch: ['cyber', 'data', 'power bi'] },
];

const CATEGORIES: OrbitCategory[] = ['All', 'Frontend', 'Backend', 'Cloud', 'Data & AI'];

function createOrbTexture(spec: TechNodeSpec): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const cx = size / 2;
  const cy = size / 2;

  ctx.clearRect(0, 0, size, size);

  // Outer glowing aura ring
  const glowGrad = ctx.createRadialGradient(cx, cy, 46, cx, cy, 122);
  glowGrad.addColorStop(0, `${spec.accent}44`);
  glowGrad.addColorStop(0.65, `${spec.accent}22`);
  glowGrad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glowGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, 122, 0, Math.PI * 2);
  ctx.fill();

  // Translucent Obsidian Glass Medallion Disk
  const bgGrad = ctx.createLinearGradient(28, 28, 228, 228);
  bgGrad.addColorStop(0, '#1e162c');
  bgGrad.addColorStop(0.55, '#0f0b17');
  bgGrad.addColorStop(1, '#141a2b');
  ctx.fillStyle = bgGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, 94, 0, Math.PI * 2);
  ctx.fill();

  // Specular top glass highlight arc
  const specGrad = ctx.createLinearGradient(cx, 34, cx, 130);
  specGrad.addColorStop(0, 'rgba(255,255,255,0.22)');
  specGrad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = specGrad;
  ctx.beginPath();
  ctx.ellipse(cx, 82, 74, 42, 0, Math.PI, Math.PI * 2);
  ctx.fill();

  // Crisp colored rim
  ctx.strokeStyle = spec.accent;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(cx, cy, 92, 0, Math.PI * 2);
  ctx.stroke();

  // Inner dashed ring
  ctx.save();
  ctx.setLineDash([8, 8]);
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 78, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Upright Symbol Monogram & Label
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 44px "Syne", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(spec.short, cx, cy - 8);

  ctx.fillStyle = spec.accent;
  ctx.font = '600 17px "JetBrains Mono", monospace';
  ctx.fillText(spec.category.toUpperCase(), cx, cy + 36);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

const TechStack = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeCat, setActiveCat] = useState<OrbitCategory>('All');
  const activeCatRef = useRef<OrbitCategory>('All');
  const scatterTriggerRef = useRef(0);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { pauseScroll, resumeScroll, scrollTo } = useSmoothScroll();

  useEffect(() => {
    activeCatRef.current = activeCat;
  }, [activeCat]);

  useEffect(() => {
    if (selectedSkill) {
      pauseScroll();
    } else {
      resumeScroll();
    }
    return () => resumeScroll();
  }, [selectedSkill, pauseScroll, resumeScroll]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedSkill(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Build proof lookup for the clicked skill / 3D orb
  const skillProof = useMemo(() => {
    if (!selectedSkill) return null;
    const lower = selectedSkill.toLowerCase();
    const matchedNode = TECH_NODES.find(
      (n) =>
        n.label.toLowerCase() === lower ||
        lower.includes(n.short.toLowerCase()) ||
        n.queryMatch.some((k) => lower.includes(k))
    );
    const terms = matchedNode ? matchedNode.queryMatch : [lower.split(' ')[0]];

    const relatedProjects = PROJECTS.filter((p) => {
      const hay = `${p.title} ${p.subtitle} ${p.stack.join(' ')} ${p.summary}`.toLowerCase();
      return terms.some((t) => hay.includes(t));
    });

    const relatedCerts = CERTIFICATIONS.filter((c) => {
      const hay = `${c.title} ${c.issuer} ${c.tag} ${c.category}`.toLowerCase();
      return terms.some((t) => hay.includes(t));
    });

    return {
      title: selectedSkill,
      accent: matchedNode?.accent || '#c2a4ff',
      category: matchedNode?.category || 'Core Engineering',
      projects: relatedProjects,
      certs: relatedCerts,
    };
  }, [selectedSkill]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth <= 768;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const getSize = () => ({
      w: container.clientWidth || window.innerWidth,
      h: Math.max(container.clientHeight, isMobile ? 320 : 440),
    });

    const initSize = getSize();
    renderer.setSize(initSize.w, initSize.h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, initSize.w / initSize.h, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 15.5 : 13.5);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);
    const pointViolet = new THREE.PointLight(0xc2a4ff, 3.2, 30);
    pointViolet.position.set(5, 4, 8);
    scene.add(pointViolet);
    const pointCyan = new THREE.PointLight(0x38bdf8, 2.4, 28);
    pointCyan.position.set(-5, -3, 7);
    scene.add(pointCyan);

    // Central Wireframe Crystal Neural Core
    const coreGroup = new THREE.Group();
    const outerIcoGeo = new THREE.IcosahedronGeometry(1.35, 1);
    const outerIcoMat = new THREE.MeshBasicMaterial({
      color: 0xc2a4ff,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const outerIco = new THREE.Mesh(outerIcoGeo, outerIcoMat);
    coreGroup.add(outerIco);

    const innerIcoGeo = new THREE.OctahedronGeometry(0.72, 0);
    const innerIcoMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x7f40ff,
      emissiveIntensity: 0.9,
      metalness: 0.85,
      roughness: 0.15,
    });
    const innerIco = new THREE.Mesh(innerIcoGeo, innerIcoMat);
    coreGroup.add(innerIco);

    const ringGeo1 = new THREE.TorusGeometry(3.2, 0.018, 12, 96);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xc2a4ff,
      transparent: true,
      opacity: 0.22,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.38;
    coreGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(4.45, 0.015, 12, 110);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.16,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.34;
    ring2.rotation.y = Math.PI * 0.18;
    coreGroup.add(ring2);

    scene.add(coreGroup);

    // Orbiting Tech Medallion Sprites + Constellation Lines
    const nodesGroup = new THREE.Group();
    scene.add(nodesGroup);

    const orbGeo = new THREE.PlaneGeometry(1.62, 1.62);
    const createdTextures: THREE.CanvasTexture[] = [];
    const createdMaterials: THREE.MeshBasicMaterial[] = [];

    interface OrbNode {
      spec: TechNodeSpec;
      mesh: THREE.Mesh;
      basePos: THREE.Vector3;
      vel: THREE.Vector3;
      phase: number;
      orbitAngle: number;
      orbitR: number;
    }

    const orbNodes: OrbNode[] = TECH_NODES.map((spec, idx) => {
      const tex = createOrbTexture(spec);
      createdTextures.push(tex);
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 1,
        depthWrite: false,
      });
      createdMaterials.push(mat);

      const mesh = new THREE.Mesh(orbGeo, mat);
      const goldenAngle = idx * 2.3999632;
      const bandRadius = 2.55 + (idx / TECH_NODES.length) * (isMobile ? 2.4 : 3.2);
      const x = Math.cos(goldenAngle) * bandRadius * (isMobile ? 0.92 : 1.32);
      const y = Math.sin(goldenAngle) * bandRadius * (isMobile ? 0.72 : 0.64);
      const z = Math.sin(idx * 1.7) * 1.4;

      const basePos = new THREE.Vector3(x, y, z);
      mesh.position.copy(basePos);
      mesh.userData = { label: spec.label };
      nodesGroup.add(mesh);

      return {
        spec,
        mesh,
        basePos,
        vel: new THREE.Vector3(),
        phase: idx * 0.72,
        orbitAngle: goldenAngle,
        orbitR: bandRadius,
      };
    });

    // Dynamic Constellation Connection Lines
    const maxSegments = TECH_NODES.length * TECH_NODES.length;
    const linePositions = new Float32Array(maxSegments * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xc2a4ff,
      transparent: true,
      opacity: 0.22,
    });
    const linesMesh = new THREE.LineSegments(lineGeo, lineMat);
    nodesGroup.add(linesMesh);

    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2(99, 99);
    const pointerWorld = new THREE.Vector3(99, 99, 0);
    let lastScatter = scatterTriggerRef.current;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
      pointerNDC.set(nx, ny);
      pointerWorld.set(nx * 6.5, ny * 3.6, 0);
    };

    const onPointerLeave = () => {
      pointerNDC.set(99, 99);
      pointerWorld.set(99, 99, 0);
    };

    const onClick = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
      raycaster.setFromCamera(new THREE.Vector2(nx, ny), camera);
      const hits = raycaster.intersectObjects(
        orbNodes.map((o) => o.mesh),
        false
      );
      if (hits[0]?.object?.userData?.label) {
        setSelectedSkill(String(hits[0].object.userData.label));
      }
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave);
    container.addEventListener('click', onClick);

    const onResize = () => {
      if (!container) return;
      const { w, h } = getSize();
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let isVisible = false;
    const visObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.04 }
    );
    visObserver.observe(container);

    const clock = new THREE.Clock();
    const diff = new THREE.Vector3();
    let rafId = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const elapsed = clock.getElapsedTime();
      const currentCat = activeCatRef.current;

      // Scatter pulse triggered from button
      if (scatterTriggerRef.current !== lastScatter) {
        lastScatter = scatterTriggerRef.current;
        orbNodes.forEach((node) => {
          node.vel.set(
            THREE.MathUtils.randFloatSpread(0.32),
            THREE.MathUtils.randFloatSpread(0.24),
            THREE.MathUtils.randFloatSpread(0.26)
          );
        });
      }

      if (!shouldReduceMotion) {
        outerIco.rotation.y += 0.004;
        outerIco.rotation.x += 0.002;
        innerIco.rotation.y -= 0.009;
        innerIco.rotation.z += 0.005;
        ring1.rotation.z += 0.003;
        ring2.rotation.z -= 0.0025;
      }

      raycaster.setFromCamera(pointerNDC, camera);
      const hoveredMesh = raycaster.intersectObjects(
        orbNodes.map((o) => o.mesh),
        false
      )[0]?.object;

      container.style.cursor = hoveredMesh ? 'pointer' : 'grab';

      for (let i = 0; i < orbNodes.length; i++) {
        const node = orbNodes[i];
        const matches = currentCat === 'All' || node.spec.category === currentCat;
        const isHovered = hoveredMesh === node.mesh;

        const spinSpeed = shouldReduceMotion ? 0 : 0.14;
        const curAngle = node.orbitAngle + elapsed * spinSpeed;
        const targetX = Math.cos(curAngle) * node.orbitR * (isMobile ? 0.92 : 1.28);
        const targetY =
          Math.sin(curAngle) * node.orbitR * (isMobile ? 0.7 : 0.62) +
          Math.sin(elapsed * 1.4 + node.phase) * 0.18;
        const targetZ =
          (matches ? (currentCat === 'All' ? 0 : 1.65) : -1.8) +
          Math.sin(elapsed * 0.9 + node.phase) * 0.55;

        node.vel.x += (targetX - node.mesh.position.x) * 0.032;
        node.vel.y += (targetY - node.mesh.position.y) * 0.032;
        node.vel.z += (targetZ - node.mesh.position.z) * 0.04;

        // Cursor repulsion
        diff.subVectors(node.mesh.position, pointerWorld);
        const pDist = diff.length();
        if (pDist < 1.85 && pDist > 0.01 && !isHovered) {
          diff.normalize().multiplyScalar((1.85 - pDist) * 0.035);
          node.vel.add(diff);
        }

        node.vel.multiplyScalar(0.86);
        node.mesh.position.add(node.vel);

        // Keep upright & crisp facing camera
        node.mesh.quaternion.copy(camera.quaternion);

        const targetScale = isHovered ? 1.26 : matches ? 1.0 : 0.72;
        const s = THREE.MathUtils.lerp(node.mesh.scale.x, targetScale, 0.12);
        node.mesh.scale.setScalar(s);

        const mat = node.mesh.material as THREE.MeshBasicMaterial;
        const targetOpacity = matches ? 0.98 : 0.25;
        mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOpacity, 0.1);
      }

      // Rebuild nearby neural edges
      let segIdx = 0;
      const maxConnectDist = isMobile ? 2.8 : 3.25;
      for (let i = 0; i < orbNodes.length; i++) {
        for (let j = i + 1; j < orbNodes.length; j++) {
          const p1 = orbNodes[i].mesh.position;
          const p2 = orbNodes[j].mesh.position;
          if (p1.distanceTo(p2) < maxConnectDist) {
            const base = segIdx * 6;
            linePositions[base] = p1.x;
            linePositions[base + 1] = p1.y;
            linePositions[base + 2] = p1.z - 0.15;
            linePositions[base + 3] = p2.x;
            linePositions[base + 4] = p2.y;
            linePositions[base + 5] = p2.z - 0.15;
            segIdx++;
          }
        }
      }
      lineGeo.setDrawRange(0, segIdx * 2);
      lineGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      visObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      container.removeEventListener('click', onClick);
      window.removeEventListener('resize', onResize);

      outerIcoGeo.dispose();
      outerIcoMat.dispose();
      innerIcoGeo.dispose();
      innerIcoMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      orbGeo.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      createdTextures.forEach((t) => t.dispose());
      createdMaterials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [shouldReduceMotion]);

  return (
    <section id="skills" className="section-container py-16 sm:py-24 space-y-8 overflow-x-clip">
      {/* Liquid Transparent Interactive 3D Tech Constellation Stage */}
      <div className="liquid-glass rounded-3xl p-5 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-white/10 pb-5">
          <div>
            <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#c2a4ff]">
              <Cpu className="h-3.5 w-3.5" />
              05 / Interactive 3D Tech Constellation
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              My <span className="text-[#c2a4ff]">Techstack</span>
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#eae5ec]/70">
              Filter by domain or click any glowing 3D orb or skill chip to inspect verified projects &amp; certs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  data-cursor="disable"
                  className={`relative rounded-full px-3.5 py-1.5 font-mono text-[11px] transition ${
                    active
                      ? 'bg-[#c2a4ff] font-semibold text-[#0b080c] shadow-[0_0_20px_-4px_rgba(194,164,255,0.65)]'
                      : 'liquid-glass-pill text-[#eae5ec]/80 hover:border-[#c2a4ff]/65'
                  }`}
                >
                  {cat}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => {
                scatterTriggerRef.current += 1;
              }}
              data-cursor="disable"
              className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] text-[#38bdf8] transition hover:border-[#38bdf8]"
              title="Pulse 3D Orbit"
            >
              <RotateCcw className="h-3 w-3" /> Pulse Orbit
            </button>
          </div>
        </div>

        {/* 3D WebGL Canvas (Desktop & Mobile!) */}
        <div className="relative h-[340px] sm:h-[440px] lg:h-[490px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(ellipse_at_center,rgba(127,64,255,0.14)_0%,rgba(11,8,14,0.85)_72%)]">
          <div ref={containerRef} className="tech-canvas h-full w-full" />
          <div className="pointer-events-none absolute bottom-3 left-3 sm:left-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/45 px-3 py-1 font-mono text-[10px] text-[#eae5ec]/70 backdrop-blur-md">
            <Sparkles className="h-3 w-3 text-[#c2a4ff]" />
            Click any orbiting medallion · {TECH_NODES.length} Core Nodes
          </div>
        </div>

        {/* Dual Kinetic Tech Marquee Strip */}
        <div className="space-y-2.5 overflow-hidden pt-1">
          <div className="overflow-hidden">
            <div className="loading-marquee-track gap-2.5">
              {[...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE].map((item, idx) => (
                <button
                  key={`r1-${idx}`}
                  type="button"
                  onClick={() => setSelectedSkill(item)}
                  className="liquid-glass-pill shrink-0 rounded-full px-3.5 py-1 font-mono text-[11px] text-[#eae5ec]/85 transition hover:border-[#c2a4ff] hover:text-[#c2a4ff]"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="overflow-hidden">
            <div className="loading-marquee-track-reverse gap-2.5">
              {[...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO].map((item, idx) => (
                <button
                  key={`r2-${idx}`}
                  type="button"
                  onClick={() => setSelectedSkill(item)}
                  className="liquid-glass-pill shrink-0 rounded-full px-3.5 py-1 font-mono text-[11px] text-[#38bdf8]/90 transition hover:border-[#38bdf8]"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Liquid-Glass Bento Arsenal Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.id}
            className="liquid-glass-card rounded-2xl p-5"
          >
            <div className="relative z-10 flex items-center justify-between mb-3.5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#c2a4ff]">
                {group.label}
              </p>
              <span className="liquid-glass-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] text-[#eae5ec]/65">
                {group.items.length} skills
              </span>
            </div>
            <div className="relative z-10 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSelectedSkill(item)}
                  data-cursor="disable"
                  className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-[#eae5ec]/90 transition hover:border-[#c2a4ff] hover:bg-[#c2a4ff]/15 hover:text-white"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Liquid-Glass Skill Proof Pop-Up Modal */}
      <AnimatePresence>
        {skillProof && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedSkill(null)}
            className="fixed inset-0 z-[10000] flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              data-lenis-prevent
              initial={{ y: 36, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 28, opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 330, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass-modal max-h-[88dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl sm:rounded-3xl p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-4">
                <div>
                  <span className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#c2a4ff]">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: skillProof.accent }}
                    />
                    {skillProof.category}
                  </span>
                  <h3 className="mt-2.5 text-xl sm:text-2xl font-semibold text-white">
                    {skillProof.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  aria-label="Close skill proof"
                  className="liquid-glass-pill flex h-9 w-9 items-center justify-center rounded-xl hover:border-[#c2a4ff]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-5">
                <div>
                  <p className="mb-2.5 flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#c2a4ff]">
                    <FolderGit2 className="h-3.5 w-3.5" /> Applied In Projects ({skillProof.projects.length})
                  </p>
                  {skillProof.projects.length > 0 ? (
                    <div className="space-y-2">
                      {skillProof.projects.map((p) => (
                        <a
                          key={p.id}
                          href={p.liveUrl || p.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs sm:text-sm text-[#eae5ec] transition hover:border-[#c2a4ff]"
                        >
                          <span className="truncate font-medium">{p.title}</span>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-[#38bdf8]" />
                        </a>
                      ))}
                    </div>
                  ) : (
                    <p className="rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-xs text-[#eae5ec]/65">
                      Used across coursework, problem-solving, and cloud/full-stack exploration.
                    </p>
                  )}
                </div>

                <div>
                  <p className="mb-2.5 flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#c2a4ff]">
                    <Award className="h-3.5 w-3.5" /> Supporting Certifications ({skillProof.certs.length})
                  </p>
                  {skillProof.certs.length > 0 ? (
                    <div className="space-y-2">
                      {skillProof.certs.slice(0, 4).map((c) => (
                        <div
                          key={c.id}
                          className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs text-[#eae5ec]/85"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#38bdf8]" />
                          <span className="truncate">{c.title}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-xs text-[#eae5ec]/65">
                      Backed by K L University B.Tech CSE foundation &amp; practical engineering builds.
                    </p>
                  )}
                </div>

                <div className="flex gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSkill(null);
                      window.setTimeout(() => scrollTo('#work'), 150);
                    }}
                    className="flex-1 rounded-xl bg-[#c2a4ff] py-2.5 text-xs font-semibold text-[#0b080c] transition hover:brightness-110"
                  >
                    Explore Projects
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSkill(null);
                      window.setTimeout(() => scrollTo('#credentials'), 150);
                    }}
                    className="liquid-glass-pill flex-1 rounded-xl py-2.5 text-xs font-semibold text-[#eae5ec] transition hover:border-[#c2a4ff]"
                  >
                    View Credentials
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default TechStack;
