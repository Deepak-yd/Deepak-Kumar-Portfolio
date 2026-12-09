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

type OrbitCategory = 'All' | 'Languages' | 'Frontend' | 'Backend' | 'Cloud & DB';

interface TechNodeSpec {
  id: string;
  label: string;
  short: string;
  accent: string;
  category: Exclude<OrbitCategory, 'All'>;
  queryMatch: string[];
}

const TECH_NODES: TechNodeSpec[] = [
  { id: 'java', label: 'Java', short: 'Java', accent: '#fb923c', category: 'Languages', queryMatch: ['java'] },
  { id: 'python', label: 'Python', short: 'Python', accent: '#fde047', category: 'Languages', queryMatch: ['python', 'ai/ml'] },
  { id: 'c', label: 'C', short: 'C', accent: '#60a5fa', category: 'Languages', queryMatch: ['c', 'iot'] },
  { id: 'cpp', label: 'C++', short: 'C++', accent: '#38bdf8', category: 'Languages', queryMatch: ['c++'] },
  { id: 'js', label: 'JavaScript', short: 'JS', accent: '#facc15', category: 'Languages', queryMatch: ['javascript', 'web'] },
  { id: 'react', label: 'React.js', short: 'React', accent: '#38bdf8', category: 'Frontend', queryMatch: ['react'] },
  { id: 'html', label: 'HTML5', short: 'HTML5', accent: '#f97316', category: 'Frontend', queryMatch: ['html', 'front-end', 'web'] },
  { id: 'css', label: 'CSS3', short: 'CSS3', accent: '#60a5fa', category: 'Frontend', queryMatch: ['css', 'front-end', 'web'] },
  { id: 'tailwind', label: 'Tailwind CSS', short: 'TWCSS', accent: '#22d3ee', category: 'Frontend', queryMatch: ['tailwind', 'react'] },
  { id: 'spring', label: 'Spring Boot', short: 'Spring', accent: '#4ade80', category: 'Backend', queryMatch: ['spring boot'] },
  { id: 'rest', label: 'REST APIs', short: 'REST', accent: '#c2a4ff', category: 'Backend', queryMatch: ['rest', 'spring boot'] },
  { id: 'sec', label: 'Spring Security', short: 'Sec', accent: '#f472b6', category: 'Backend', queryMatch: ['spring security', 'ethical hacking'] },
  { id: 'jwt', label: 'JWT Authentication', short: 'JWT', accent: '#fb7185', category: 'Backend', queryMatch: ['jwt', 'spring security'] },
  { id: 'postgres', label: 'PostgreSQL', short: 'PGSQL', accent: '#60a5fa', category: 'Cloud & DB', queryMatch: ['postgresql'] },
  { id: 'mysql', label: 'MySQL', short: 'MySQL', accent: '#38bdf8', category: 'Cloud & DB', queryMatch: ['mysql'] },
  { id: 'aws', label: 'AWS', short: 'AWS', accent: '#ff9900', category: 'Cloud & DB', queryMatch: ['aws'] },
  { id: 'docker', label: 'Docker', short: 'Docker', accent: '#0ea5e9', category: 'Cloud & DB', queryMatch: ['docker'] },
  { id: 'linux', label: 'Linux', short: 'Linux', accent: '#e2e8f0', category: 'Cloud & DB', queryMatch: ['linux', 'ethical hacking'] },
];

const CATEGORIES: OrbitCategory[] = ['All', 'Languages', 'Frontend', 'Backend', 'Cloud & DB'];

function createOrbTexture(spec: TechNodeSpec): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  ctx.clearRect(0, 0, size, size);

  const glowGrad = ctx.createRadialGradient(cx, cy, 46, cx, cy, 122);
  glowGrad.addColorStop(0, `${spec.accent}44`);
  glowGrad.addColorStop(0.65, `${spec.accent}22`);
  glowGrad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glowGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, 122, 0, Math.PI * 2);
  ctx.fill();

  const bgGrad = ctx.createLinearGradient(28, 28, 228, 228);
  bgGrad.addColorStop(0, '#1e162c');
  bgGrad.addColorStop(0.55, '#0f0b17');
  bgGrad.addColorStop(1, '#141a2b');
  ctx.fillStyle = bgGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, 94, 0, Math.PI * 2);
  ctx.fill();

  const specGrad = ctx.createLinearGradient(cx, 34, cx, 130);
  specGrad.addColorStop(0, 'rgba(255,255,255,0.22)');
  specGrad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = specGrad;
  ctx.beginPath();
  ctx.ellipse(cx, 82, 74, 42, 0, Math.PI, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = spec.accent;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(cx, cy, 92, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 42px "Syne", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(spec.short, cx, cy - 8);

  ctx.fillStyle = spec.accent;
  ctx.font = '600 15px "JetBrains Mono", monospace';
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
  const [hoveredSkill, setHoveredSkill] = useState<{ label: string; group: string } | null>(null);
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

  const skillProof = useMemo(() => {
    if (!selectedSkill) return null;
    const lower = selectedSkill.toLowerCase();
    const matchedGroup = SKILL_GROUPS.find((g) =>
      g.items.some((item) => item.toLowerCase() === lower)
    );
    const matchedNode = TECH_NODES.find(
      (n) =>
        n.label.toLowerCase() === lower ||
        lower.includes(n.short.toLowerCase()) ||
        n.queryMatch.some((k) => lower.includes(k))
    );
    const terms = matchedNode ? matchedNode.queryMatch : [lower.split(' ')[0]];

    const relatedProjects = PROJECTS.filter((p) => {
      const hay = `${p.title} ${p.subtitle} ${p.stack.join(' ')} ${p.highlights.join(' ')}`.toLowerCase();
      return terms.some((t) => hay.includes(t));
    });

    const relatedCerts = CERTIFICATIONS.filter((c) => {
      const hay = `${c.title} ${c.issuer} ${c.skills.join(' ')} ${c.category}`.toLowerCase();
      return terms.some((t) => hay.includes(t));
    });

    return {
      title: selectedSkill,
      accent: matchedNode?.accent || '#c2a4ff',
      category: matchedGroup?.label || matchedNode?.category || 'Technical Skill',
      description: matchedGroup?.summary || 'Applied across backend, cloud, or foundational CS coursework.',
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
      h: Math.max(container.clientHeight, isMobile ? 300 : 420),
    });

    const initSize = getSize();
    renderer.setSize(initSize.w, initSize.h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, initSize.w / initSize.h, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 16 : 13.8);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);
    const pointViolet = new THREE.PointLight(0xc2a4ff, 3.2, 30);
    pointViolet.position.set(5, 4, 8);
    scene.add(pointViolet);
    const pointCyan = new THREE.PointLight(0x38bdf8, 2.4, 28);
    pointCyan.position.set(-5, -3, 7);
    scene.add(pointCyan);

    const coreGroup = new THREE.Group();
    const outerIcoGeo = new THREE.IcosahedronGeometry(1.3, 1);
    const outerIcoMat = new THREE.MeshBasicMaterial({
      color: 0xc2a4ff,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const outerIco = new THREE.Mesh(outerIcoGeo, outerIcoMat);
    coreGroup.add(outerIco);

    const innerIcoGeo = new THREE.OctahedronGeometry(0.68, 0);
    const innerIcoMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x7f40ff,
      emissiveIntensity: 0.9,
      metalness: 0.85,
      roughness: 0.15,
    });
    const innerIco = new THREE.Mesh(innerIcoGeo, innerIcoMat);
    coreGroup.add(innerIco);

    const ringGeo1 = new THREE.TorusGeometry(3.15, 0.018, 12, 96);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xc2a4ff,
      transparent: true,
      opacity: 0.22,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.38;
    coreGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(4.35, 0.015, 12, 110);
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

    const nodesGroup = new THREE.Group();
    scene.add(nodesGroup);

    const orbGeo = new THREE.PlaneGeometry(1.56, 1.56);
    const createdTextures: THREE.CanvasTexture[] = [];
    const createdMaterials: THREE.MeshBasicMaterial[] = [];

    interface OrbNode {
      spec: TechNodeSpec;
      mesh: THREE.Mesh;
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
      const bandRadius = 2.45 + (idx / TECH_NODES.length) * (isMobile ? 2.5 : 3.25);
      mesh.position.set(
        Math.cos(goldenAngle) * bandRadius * (isMobile ? 0.92 : 1.3),
        Math.sin(goldenAngle) * bandRadius * (isMobile ? 0.72 : 0.62),
        Math.sin(idx * 1.7) * 1.4
      );
      mesh.userData = { label: spec.label };
      nodesGroup.add(mesh);

      return {
        spec,
        mesh,
        vel: new THREE.Vector3(),
        phase: idx * 0.72,
        orbitAngle: goldenAngle,
        orbitR: bandRadius,
      };
    });

    const maxSegments = TECH_NODES.length * TECH_NODES.length;
    const linePositions = new Float32Array(maxSegments * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xc2a4ff,
      transparent: true,
      opacity: 0.2,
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
      pointerWorld.set(nx * 6.5, ny * 3.5, 0);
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

      if (scatterTriggerRef.current !== lastScatter) {
        lastScatter = scatterTriggerRef.current;
        orbNodes.forEach((node) => {
          node.vel.set(
            THREE.MathUtils.randFloatSpread(0.3),
            THREE.MathUtils.randFloatSpread(0.24),
            THREE.MathUtils.randFloatSpread(0.24)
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
          (matches ? (currentCat === 'All' ? 0 : 1.6) : -1.8) +
          Math.sin(elapsed * 0.9 + node.phase) * 0.55;

        node.vel.x += (targetX - node.mesh.position.x) * 0.032;
        node.vel.y += (targetY - node.mesh.position.y) * 0.032;
        node.vel.z += (targetZ - node.mesh.position.z) * 0.04;

        diff.subVectors(node.mesh.position, pointerWorld);
        const pDist = diff.length();
        if (pDist < 1.85 && pDist > 0.01 && !isHovered) {
          diff.normalize().multiplyScalar((1.85 - pDist) * 0.035);
          node.vel.add(diff);
        }

        node.vel.multiplyScalar(0.86);
        node.mesh.position.add(node.vel);
        node.mesh.quaternion.copy(camera.quaternion);

        const targetScale = isHovered ? 1.26 : matches ? 1.0 : 0.72;
        const s = THREE.MathUtils.lerp(node.mesh.scale.x, targetScale, 0.12);
        node.mesh.scale.setScalar(s);

        const mat = node.mesh.material as THREE.MeshBasicMaterial;
        mat.opacity = THREE.MathUtils.lerp(mat.opacity, matches ? 0.98 : 0.24, 0.1);
      }

      let segIdx = 0;
      const maxConnectDist = isMobile ? 2.8 : 3.2;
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
      <div className="liquid-glass rounded-3xl p-5 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-white/10 pb-5">
          <div>
            <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#c2a4ff]">
              <Cpu className="h-3.5 w-3.5" />
              05 / Technical Skills
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              Technical <span className="text-[#c2a4ff]">Skills</span>
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#eae5ec]/70">
              Hover a skill pill to preview context or click any orb / pill to inspect related projects &amp; credentials.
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

        <div className="relative h-[320px] sm:h-[420px] lg:h-[460px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(ellipse_at_center,rgba(127,64,255,0.14)_0%,rgba(11,8,14,0.85)_72%)]">
          <div ref={containerRef} className="tech-canvas h-full w-full" />
          <div className="pointer-events-none absolute bottom-3 left-3 sm:left-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/45 px-3 py-1 font-mono text-[10px] text-[#eae5ec]/70 backdrop-blur-md">
            <Sparkles className="h-3 w-3 text-[#c2a4ff]" />
            Click any 3D skill orb · {TECH_NODES.length} Core Technologies
          </div>
        </div>

        <div className="space-y-2 overflow-hidden pt-1">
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

      {/* Live Hover Preview Tooltip Bar */}
      <AnimatePresence>
        {hoveredSkill && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className="liquid-glass-pill mx-auto flex w-fit items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[11px] text-[#eae5ec]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
            <span className="text-[#c2a4ff] font-semibold">{hoveredSkill.label}</span>
            <span className="text-white/50">·</span>
            <span className="text-white/75">{hoveredSkill.group}</span>
            <span className="text-[#38bdf8]">(Click to inspect projects)</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clean Minimalist 7-Category Bento Pills */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.id}
            className={`liquid-glass-card rounded-2xl p-5 ${
              group.id === 'coursework' ? 'sm:col-span-2 lg:col-span-3' : ''
            }`}
          >
            <div className="relative z-10 flex items-center justify-between mb-3.5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#c2a4ff]">
                {group.label}
              </p>
              <span className="liquid-glass-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] text-[#eae5ec]/65">
                {group.items.length}
              </span>
            </div>
            <div className="relative z-10 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <button
                  key={item}
                  type="button"
                  onMouseEnter={() => setHoveredSkill({ label: item, group: group.label })}
                  onMouseLeave={() => setHoveredSkill(null)}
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

      {/* Interactive Skill Pop-Up Modal */}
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
                  <p className="mt-1 text-xs text-[#eae5ec]/70">{skillProof.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  aria-label="Close skill modal"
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
                          href={p.githubUrl}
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
                      Core technical discipline practiced across KL University coursework and engineering exercises.
                    </p>
                  )}
                </div>

                {skillProof.certs.length > 0 && (
                  <div>
                    <p className="mb-2.5 flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#c2a4ff]">
                      <Award className="h-3.5 w-3.5" /> Supporting Certifications
                    </p>
                    <div className="space-y-2">
                      {skillProof.certs.map((c) => (
                        <div
                          key={c.id}
                          className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs text-[#eae5ec]/85"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#38bdf8]" />
                          <span className="truncate">{c.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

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
                    Certifications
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
