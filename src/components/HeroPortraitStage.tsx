import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RGBELoader } from 'three-stdlib';
import { useLoading } from '../context/LoadingProvider';
import { setProgress } from './Loading';
import { setAllTimeline, setPortraitTimeline } from './utils/GsapScroll';

const GREENSCREEN_SRC = '/images/deepak-greenscreen.jpg';

type SymbolKey =
  | 'react'
  | 'java'
  | 'python'
  | 'js'
  | 'ts'
  | 'cpp'
  | 'spring'
  | 'aws'
  | 'docker'
  | 'node'
  | 'mongo'
  | 'postgres'
  | 'mysql'
  | 'next';

const VECTOR_MEDALLIONS: Array<{ key: SymbolKey; bg: string; fg: string; accent: string }> = [
  { key: 'react', bg: '#0c1a26', fg: '#61dafb', accent: '#ffffff' },
  { key: 'java', bg: '#1e122b', fg: '#ff9e2c', accent: '#68b5ff' },
  { key: 'python', bg: '#131b2e', fg: '#4b8bbe', accent: '#ffe873' },
  { key: 'js', bg: '#26200b', fg: '#f7df1e', accent: '#0b080c' },
  { key: 'ts', bg: '#101f36', fg: '#3178c6', accent: '#ffffff' },
  { key: 'cpp', bg: '#111e36', fg: '#659ad2', accent: '#ffffff' },
  { key: 'spring', bg: '#102418', fg: '#6db33f', accent: '#ffffff' },
  { key: 'aws', bg: '#21181c', fg: '#ff9900', accent: '#ffffff' },
  { key: 'docker', bg: '#0f2236', fg: '#2496ed', accent: '#ffffff' },
  { key: 'node', bg: '#112214', fg: '#5fa04e', accent: '#a4e88e' },
  { key: 'mongo', bg: '#0e2114', fg: '#47a248', accent: '#a8f0a4' },
  { key: 'postgres', bg: '#121b33', fg: '#4169e1', accent: '#c2a4ff' },
  { key: 'mysql', bg: '#0f2029', fg: '#00a8c6', accent: '#f29111' },
  { key: 'next', bg: '#14111a', fg: '#eae5ec', accent: '#c2a4ff' },
];

interface PortraitPixelCloudData {
  dataUrl: string;
  aspect: number;
  positions: Float32Array;
  scatterPositions: Float32Array;
  colors: Float32Array;
  delays: Float32Array;
  count: number;
}

function createVectorMedallionTexture(spec: {
  key: SymbolKey;
  bg: string;
  fg: string;
  accent: string;
}): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(256, 220, 40, 256, 256, 256);
  grad.addColorStop(0, spec.bg);
  grad.addColorStop(1, '#0b080c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  ctx.save();
  ctx.translate(256, 256);
  ctx.scale(2.15, 2.15);
  ctx.shadowColor = spec.fg;
  ctx.shadowBlur = 16;

  if (spec.key === 'react') {
    ctx.strokeStyle = spec.fg;
    ctx.lineWidth = 6;
    for (let i = 0; i < 3; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 3);
      ctx.beginPath();
      ctx.ellipse(0, 0, 54, 21, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = spec.fg;
    ctx.beginPath();
    ctx.arc(0, 0, 11, 0, Math.PI * 2);
    ctx.fill();
  } else if (spec.key === 'java') {
    ctx.strokeStyle = spec.fg;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-14, -46);
    ctx.bezierCurveTo(-24, -28, 4, -22, -8, -8);
    ctx.moveTo(10, -50);
    ctx.bezierCurveTo(-2, -32, 24, -22, 12, -8);
    ctx.stroke();

    ctx.fillStyle = spec.accent;
    ctx.beginPath();
    ctx.roundRect(-28, 2, 56, 36, [4, 4, 22, 22]);
    ctx.fill();

    ctx.strokeStyle = spec.accent;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(30, 18, 12, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(0, 46, 38, 7, 0, 0, Math.PI * 2);
    ctx.fillStyle = spec.fg;
    ctx.fill();
  } else if (spec.key === 'python') {
    ctx.fillStyle = spec.fg;
    ctx.beginPath();
    ctx.roundRect(-28, -46, 50, 36, 15);
    ctx.fill();
    ctx.fillStyle = spec.accent;
    ctx.beginPath();
    ctx.roundRect(-22, 10, 50, 36, 15);
    ctx.fill();
    ctx.fillStyle = '#0b080c';
    ctx.beginPath();
    ctx.arc(-10, -30, 5, 0, Math.PI * 2);
    ctx.arc(10, 30, 5, 0, Math.PI * 2);
    ctx.fill();
  } else if (spec.key === 'js') {
    ctx.fillStyle = spec.fg;
    ctx.beginPath();
    ctx.roundRect(-42, -42, 84, 84, 16);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = spec.accent;
    ctx.font = '700 44px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('JS', 8, 12);
  } else if (spec.key === 'ts') {
    ctx.fillStyle = spec.fg;
    ctx.beginPath();
    ctx.roundRect(-42, -42, 84, 84, 16);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = spec.accent;
    ctx.font = '700 44px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('TS', 6, 12);
  } else if (spec.key === 'cpp') {
    ctx.strokeStyle = spec.fg;
    ctx.lineWidth = 9;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 - Math.PI / 6;
      const px = Math.cos(a) * 54;
      const py = Math.sin(a) * 54;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();

    ctx.strokeStyle = spec.accent;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(-12, 0, 19, 0.55, Math.PI * 2 - 0.55);
    ctx.stroke();

    ctx.lineWidth = 5.5;
    ctx.beginPath();
    ctx.moveTo(12, 0);
    ctx.lineTo(26, 0);
    ctx.moveTo(19, -7);
    ctx.lineTo(19, 7);
    ctx.moveTo(30, 0);
    ctx.lineTo(44, 0);
    ctx.moveTo(37, -7);
    ctx.lineTo(37, 7);
    ctx.stroke();
  } else if (spec.key === 'spring' || spec.key === 'node') {
    ctx.fillStyle = spec.fg;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const px = Math.cos(a) * 52;
      const py = Math.sin(a) * 52;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = spec.accent;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    if (spec.key === 'spring') {
      ctx.beginPath();
      ctx.moveTo(-16, 18);
      ctx.quadraticCurveTo(22, 14, 22, -20);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (spec.key === 'aws') {
    ctx.strokeStyle = spec.accent;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(-18, -8, 17, Math.PI * 0.85, Math.PI * 1.9);
    ctx.arc(4, -16, 22, Math.PI * 1.05, Math.PI * 1.95);
    ctx.arc(26, -6, 14, Math.PI * 1.3, Math.PI * 0.45);
    ctx.lineTo(-22, 9);
    ctx.stroke();

    ctx.strokeStyle = spec.fg;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(-32, 24);
    ctx.quadraticCurveTo(0, 44, 34, 24);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(24, 20);
    ctx.lineTo(36, 24);
    ctx.lineTo(28, 34);
    ctx.stroke();
  } else if (spec.key === 'docker') {
    ctx.fillStyle = spec.fg;
    const blocks = [
      [-26, -22],
      [-9, -22],
      [8, -22],
      [-9, -39],
      [8, -39],
    ];
    blocks.forEach(([bx, by]) => ctx.fillRect(bx, by, 14, 13));
    ctx.beginPath();
    ctx.moveTo(-40, -2);
    ctx.lineTo(38, -2);
    ctx.quadraticCurveTo(40, 32, -4, 32);
    ctx.quadraticCurveTo(-40, 32, -40, -2);
    ctx.fill();
  } else if (spec.key === 'mongo') {
    ctx.fillStyle = spec.fg;
    ctx.beginPath();
    ctx.moveTo(0, -52);
    ctx.bezierCurveTo(36, -16, 32, 24, 0, 46);
    ctx.bezierCurveTo(-32, 24, -36, -16, 0, -52);
    ctx.fill();
    ctx.strokeStyle = spec.accent;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(0, -36);
    ctx.lineTo(0, 52);
    ctx.stroke();
  } else if (spec.key === 'postgres') {
    ctx.strokeStyle = spec.fg;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(-10, -8, 22, Math.PI * 0.6, Math.PI * 2.1);
    ctx.arc(14, -8, 22, Math.PI * 0.9, Math.PI * 2.4);
    ctx.stroke();
    ctx.strokeStyle = spec.accent;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.quadraticCurveTo(0, 38, 16, 36);
    ctx.stroke();
  } else if (spec.key === 'mysql') {
    ctx.strokeStyle = spec.fg;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.ellipse(0, -28, 34, 12, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-34, -28);
    ctx.lineTo(-34, 24);
    ctx.moveTo(34, -28);
    ctx.lineTo(34, 24);
    ctx.stroke();
    ctx.strokeStyle = spec.accent;
    ctx.beginPath();
    ctx.ellipse(0, 0, 34, 12, 0, 0, Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, 24, 34, 12, 0, 0, Math.PI);
    ctx.stroke();
  } else {
    ctx.strokeStyle = spec.fg;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(0, 0, 48, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-20, 24);
    ctx.lineTo(-20, -24);
    ctx.lineTo(26, 34);
    ctx.moveTo(20, -24);
    ctx.lineTo(20, 6);
    ctx.stroke();
  }

  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Strips chroma-key green background into a crisp transparent PNG AND samples
 * ~16,000+ colored 3D relief pixels directly from Deepak's silhouette for the GLSL Pixel Assemble shader.
 */
function processPortraitAndPixelCloud(img: HTMLImageElement, isMobile: boolean): PortraitPixelCloudData {
  const cropTop = Math.floor(img.naturalHeight * 0.30);
  const w = img.naturalWidth;
  const h = Math.max(img.naturalHeight - cropTop, 1);

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(img, 0, cropTop, w, h, 0, 0, w, h);

  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const maxRB = Math.max(r, b);
    const greenExcess = g - maxRB;

    if (g > 110 && greenExcess > 38) {
      data[i + 3] = 0;
    } else if (g > 75 && greenExcess > 14) {
      const t = Math.min(Math.max((greenExcess - 14) / 24, 0), 1);
      data[i + 3] = Math.round((1 - t) * 255);
      data[i + 1] = Math.min(g, maxRB + 4);
    } else if (greenExcess > 6) {
      data[i + 1] = Math.min(g, maxRB + 6);
    }
  }

  ctx.putImageData(imgData, 0, 0);
  const dataUrl = canvas.toDataURL('image/png');

  // Downsample portrait onto a crisp 3D pixel-grid for GLSL particle assembly
  const sampleH = isMobile ? 145 : 195;
  const sampleW = Math.round((w / h) * sampleH);
  const sampleCanvas = document.createElement('canvas');
  sampleCanvas.width = sampleW;
  sampleCanvas.height = sampleH;
  const sCtx = sampleCanvas.getContext('2d')!;
  sCtx.drawImage(canvas, 0, 0, sampleW, sampleH);
  const sData = sCtx.getImageData(0, 0, sampleW, sampleH).data;

  const worldHeight = isMobile ? 4.55 : 6.1;
  const worldWidth = worldHeight * (w / h);
  const yShift = isMobile ? -0.32 : -0.5;

  const posList: number[] = [];
  const scatterList: number[] = [];
  const colList: number[] = [];
  const delayList: number[] = [];

  for (let py = 0; py < sampleH; py++) {
    for (let px = 0; px < sampleW; px++) {
      const idx = (py * sampleW + px) * 4;
      const alpha = sData[idx + 3];
      if (alpha < 140) continue;

      const r = sData[idx] / 255;
      const g = sData[idx + 1] / 255;
      const b = sData[idx + 2] / 255;
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;

      const nx = px / sampleW - 0.5;
      const ny = 0.5 - py / sampleH;

      // Subtle 3D relief depth: center torso/face projects slightly forward
      const radialCenter = Math.max(0, 1 - Math.hypot(nx * 1.8, ny * 1.4));
      const tx = nx * worldWidth;
      const ty = ny * worldHeight + yShift;
      const tz = 0.45 + radialCenter * 0.42 + luma * 0.18;

      posList.push(tx, ty, tz);

      // Scattered cosmic explosion position
      const angle = Math.random() * Math.PI * 2;
      const rad = 2.8 + Math.random() * 6.8;
      scatterList.push(
        Math.cos(angle) * rad,
        (Math.random() - 0.5) * 7.8,
        (Math.random() - 0.35) * 6.5
      );

      colList.push(r, g, b);

      // Staggered wave: bottom-to-top + slight center ripple
      const heightRatio = 1 - py / sampleH;
      delayList.push(heightRatio * 0.32 + Math.random() * 0.14);
    }
  }

  return {
    dataUrl,
    aspect: w / h,
    positions: new Float32Array(posList),
    scatterPositions: new Float32Array(scatterList),
    colors: new Float32Array(colList),
    delays: new Float32Array(delayList),
    count: posList.length / 3,
  };
}

const PIXEL_VERTEX_SHADER = `
  attribute vec3 aScatterPos;
  attribute vec3 aColor;
  attribute float aDelay;

  uniform float uProgress;
  uniform float uDisperse;
  uniform float uTime;
  uniform float uPointSize;
  uniform vec2 uPointer;

  varying vec3 vColor;
  varying float vAlpha;

  float easeOutBack(float t) {
    float c1 = 1.35;
    float c3 = c1 + 1.0;
    return 1.0 + c3 * pow(t - 1.0, 3.0) + c1 * pow(t - 1.0, 2.0);
  }

  void main() {
    float localP = clamp((uProgress - aDelay) / (1.0 - aDelay * 0.65), 0.0, 1.0);
    float eased = easeOutBack(localP);
    float smoothP = 1.0 - pow(1.0 - localP, 3.0);

    vec3 pos = mix(aScatterPos, position, eased);

    // Spiral curl while flying inward
    float swirl = sin(localP * 3.14159265) * 1.45;
    float angle = atan(pos.y, pos.x) + swirl;
    pos.x += cos(angle) * swirl * 0.35;
    pos.z += sin(uTime * 2.2 + aDelay * 12.0) * (1.0 - smoothP) * 0.7;

    // Pin-and-Morph Scroll Dispersal: float portrait particles outward toward star-field edges
    float edgeMask = smoothstep(0.18, 0.92, aDelay + length(position.xy) * 0.14);
    float morphAmt = uDisperse * (0.35 + edgeMask * 0.95);
    vec3 radialOut = normalize(vec3(position.xy + vec2(0.001, 0.002), 0.18));
    vec3 starTarget = pos + radialOut * (2.6 + aDelay * 6.4) + aScatterPos * 0.32;
    pos = mix(pos, starTarget, clamp(morphAmt, 0.0, 1.0));

    // Gentle cursor ripple repulsion once assembled
    float distToPointer = distance(pos.xy, uPointer);
    float repulse = smoothstep(1.25, 0.0, distToPointer) * smoothP * (1.0 - uDisperse * 0.75);
    vec2 dir = normalize(pos.xy - uPointer + vec2(0.0001));
    pos.xy += dir * repulse * 0.38;
    pos.z += repulse * 0.55;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Larger cosmic motes while assembling or dispersing into star backdrop
    float sizeMix = mix(uPointSize * 1.9, uPointSize, smoothP) * (1.0 + uDisperse * 0.55);
    gl_PointSize = sizeMix * (10.0 / max(-mvPosition.z, 1.0));

    vColor = mix(vec3(0.76, 0.64, 1.0), aColor, clamp(localP * 1.2, 0.0, 1.0));
    vColor = mix(vColor, vec3(0.55, 0.78, 1.0), uDisperse * edgeMask * 0.5);
    vAlpha = clamp(localP * 1.8, 0.25, 1.0) * (1.0 - uDisperse * 0.68);
  }
`;

const PIXEL_FRAGMENT_SHADER = `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 coord = gl_PointCoord - vec2(0.5);
    // Crisp micro-voxel pixel square with softly rounded edges
    float d = max(abs(coord.x), abs(coord.y));
    if (d > 0.48) discard;
    float edge = smoothstep(0.48, 0.34, d);
    gl_FragColor = vec4(vColor, vAlpha * edge);
  }
`;

const HeroPortraitStage = () => {
  const webglRef = useRef<HTMLDivElement>(null);
  const { isLoading, setLoading } = useLoading();
  const isLoadingRef = useRef(isLoading);
  isLoadingRef.current = isLoading;
  const shouldReduceMotion = useReducedMotion();

  const [cloudData, setCloudData] = useState<PortraitPixelCloudData | null>(null);
  const [hdRevealOpacity, setHdRevealOpacity] = useState(0);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [8, -8]), {
    stiffness: 160,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 160,
    damping: 20,
  });
  const shiftX = useSpring(useTransform(pointerX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 140,
    damping: 20,
  });
  const shiftY = useSpring(useTransform(pointerY, [-0.5, 0.5], [-8, 8]), {
    stiffness: 140,
    damping: 20,
  });

  // Load chroma cutout + generate 3D pixel cloud data
  useEffect(() => {
    let cancelled = false;
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const progress = setProgress((val) => {
      if (!cancelled) setLoading(val);
    });

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = GREENSCREEN_SRC;

    img.onload = () => {
      if (cancelled) return;
      try {
        const result = processPortraitAndPixelCloud(img, isMobile);
        setCloudData(result);
      } catch {
        setCloudData(null);
      }
      progress.loaded().then(() => {
        if (cancelled) return;
        setPortraitTimeline();
        setAllTimeline();
      });
    };

    img.onerror = () => {
      if (!cancelled) {
        progress.clear();
        setPortraitTimeline();
        setAllTimeline();
      }
    };

    return () => {
      cancelled = true;
    };
  }, [setLoading]);

  useEffect(() => {
    if (shouldReduceMotion || window.matchMedia('(hover: none)').matches) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointerX.set(e.clientX / window.innerWidth - 0.5);
      pointerY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [shouldReduceMotion, pointerX, pointerY]);

  // Unified Three.js Scene: 3D Pixel-Assemble Portrait + 3D Language Logo Medallions + Deep Space
  useEffect(() => {
    const container = webglRef.current;
    if (!container) return;

    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setHdRevealOpacity(1);
      return;
    }

    const w = container.clientWidth || window.innerWidth;
    const h = Math.max(container.clientHeight, 440);
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.4;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, w / h, 0.1, 120);
    const baseCamZ = isMobile ? 11.4 : 9.6;
    camera.position.z = baseCamZ;

    scene.add(new THREE.AmbientLight(0xffffff, 1.5));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(5, 8, 12);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc2a4ff, 2.2);
    rimLight.position.set(-7, -4, -6);
    scene.add(rimLight);

    new RGBELoader()
      .setPath('/models/')
      .load('char_enviorment.hdr', (env) => {
        env.mapping = THREE.EquirectangularReflectionMapping;
        scene.environment = env;
        scene.environmentIntensity = 0.7;
      });

    const spaceGroup = new THREE.Group();
    scene.add(spaceGroup);

    // 1. Deep Space Starfield
    const starCount = isMobile ? 340 : 720;
    const starPos = new Float32Array(starCount * 3);
    const starCols = new Float32Array(starCount * 3);
    const starPalette = [
      new THREE.Color(0xc2a4ff),
      new THREE.Color(0xfb8dff),
      new THREE.Color(0x7f40ff),
      new THREE.Color(0xeae5ec),
    ];

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;
      starPos[i3] = (Math.random() - 0.5) * 28;
      starPos[i3 + 1] = (Math.random() - 0.5) * 18;
      starPos[i3 + 2] = (Math.random() - 0.5) * 16 - 2;
      const col = starPalette[i % starPalette.length];
      starCols[i3] = col.r;
      starCols[i3 + 1] = col.g;
      starCols[i3 + 2] = col.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starCols, 3));
    const starMat = new THREE.PointsMaterial({
      size: isMobile ? 0.065 : 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const starField = new THREE.Points(starGeo, starMat);
    spaceGroup.add(starField);

    // 2. Cosmic Orbital Rings & Wireframe Aura
    const ring1Geo = new THREE.TorusGeometry(isMobile ? 2.75 : 3.35, 0.014, 16, 140);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0xc2a4ff,
      transparent: true,
      opacity: 0.28,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.position.z = -1.4;
    ring1.rotation.x = Math.PI / 2.6;
    ring1.rotation.y = Math.PI / 7;
    spaceGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(isMobile ? 3.5 : 4.2, 0.011, 16, 140);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x7f40ff,
      transparent: true,
      opacity: 0.32,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.position.z = -2.0;
    ring2.rotation.x = -Math.PI / 2.9;
    ring2.rotation.y = -Math.PI / 5;
    spaceGroup.add(ring2);

    const auraIcoGeo = new THREE.IcosahedronGeometry(isMobile ? 1.9 : 2.35, 1);
    const auraWireGeo = new THREE.WireframeGeometry(auraIcoGeo);
    const auraWireMat = new THREE.LineBasicMaterial({
      color: 0xc2a4ff,
      transparent: true,
      opacity: 0.14,
    });
    const auraWire = new THREE.LineSegments(auraWireGeo, auraWireMat);
    auraWire.position.set(0, 0.15, -1.65);
    spaceGroup.add(auraWire);

    // 3. 3D Pixel-Assemble Portrait Point Cloud (GLSL Shader)
    let pixelGeo: THREE.BufferGeometry | null = null;
    let pixelMat: THREE.ShaderMaterial | null = null;
    let pixelPoints: THREE.Points | null = null;

    if (cloudData && cloudData.count > 0) {
      pixelGeo = new THREE.BufferGeometry();
      pixelGeo.setAttribute('position', new THREE.BufferAttribute(cloudData.positions, 3));
      pixelGeo.setAttribute('aScatterPos', new THREE.BufferAttribute(cloudData.scatterPositions, 3));
      pixelGeo.setAttribute('aColor', new THREE.BufferAttribute(cloudData.colors, 3));
      pixelGeo.setAttribute('aDelay', new THREE.BufferAttribute(cloudData.delays, 1));

      pixelMat = new THREE.ShaderMaterial({
        vertexShader: PIXEL_VERTEX_SHADER,
        fragmentShader: PIXEL_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uProgress: { value: shouldReduceMotion ? 1.0 : 0.0 },
          uDisperse: { value: 0.0 },
          uTime: { value: 0 },
          uPointSize: { value: isMobile ? 3.2 : 3.4 },
          uPointer: { value: new THREE.Vector2(99, 99) },
        },
      });

      pixelPoints = new THREE.Points(pixelGeo, pixelMat);
      scene.add(pixelPoints);
    }

    // 4. 14 Centered Vector 3D Beveled Logo Medallions
    const discFaceGeo = new THREE.CircleGeometry(0.56, 48);
    const discBackGeo = new THREE.CylinderGeometry(0.58, 0.58, 0.09, 48);
    const rimRingGeo = new THREE.TorusGeometry(0.58, 0.042, 16, 48);
    const backingMat = new THREE.MeshStandardMaterial({
      color: '#150f1d',
      metalness: 0.75,
      roughness: 0.25,
    });

    const createdTextures: THREE.Texture[] = [];
    const createdMaterials: THREE.Material[] = [backingMat];

    interface MedallionItem {
      group: THREE.Group;
      rimMat: THREE.MeshStandardMaterial;
      baseScale: number;
      angle: number;
      radiusX: number;
      radiusY: number;
      baseY: number;
      zDepth: number;
      orbitSpeed: number;
      bobPhase: number;
      scatterPos: THREE.Vector3;
      scatterRot: THREE.Vector3;
      delay: number;
    }

    const medallions: MedallionItem[] = VECTOR_MEDALLIONS.map((spec, idx) => {
      const tex = createVectorMedallionTexture(spec);
      createdTextures.push(tex);

      const faceMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true });
      const rimMat = new THREE.MeshStandardMaterial({
        color: spec.fg,
        emissive: spec.fg,
        emissiveIntensity: 0.45,
        metalness: 0.6,
        roughness: 0.25,
      });
      createdMaterials.push(faceMat, rimMat);

      const medallionGroup = new THREE.Group();
      const bodyMesh = new THREE.Mesh(discBackGeo, backingMat);
      bodyMesh.rotation.x = Math.PI / 2;
      medallionGroup.add(bodyMesh);

      const frontFace = new THREE.Mesh(discFaceGeo, faceMat);
      frontFace.position.z = 0.05;
      medallionGroup.add(frontFace);

      const backFace = new THREE.Mesh(discFaceGeo, faceMat);
      backFace.position.z = -0.05;
      backFace.rotation.y = Math.PI;
      medallionGroup.add(backFace);

      const rimMesh = new THREE.Mesh(rimRingGeo, rimMat);
      medallionGroup.add(rimMesh);

      const baseScale = (isMobile ? 0.48 : 0.58) + (idx % 3) * 0.05;
      const angle = (idx / VECTOR_MEDALLIONS.length) * Math.PI * 2;
      const band = idx % 3;
      const radiusX = (isMobile ? 2.15 : 2.4) + band * (isMobile ? 0.35 : 0.45);
      const radiusY = (isMobile ? 1.45 : 1.9) + (idx % 2) * 0.45;
      const baseY = ((idx % 5) - 2) * 0.65;
      const zDepth = -2.6 + (idx % 4) * 0.6;

      const scatterAngle = angle + Math.PI * 0.75;
      const scatterDist = (isMobile ? 9.5 : 14.5) + (idx % 3) * 3.0;
      const scatterPos = new THREE.Vector3(
        Math.cos(scatterAngle) * scatterDist,
        (idx % 2 === 0 ? 1 : -1) * (3.5 + (idx % 4) * 1.6),
        -12 + (idx % 5) * 3.8
      );
      const scatterRot = new THREE.Vector3(
        (idx % 2 === 0 ? 1 : -1) * Math.PI * 1.4,
        Math.PI * 2.2,
        ((idx % 3) - 1) * Math.PI
      );

      medallionGroup.position.copy(scatterPos);
      medallionGroup.scale.setScalar(shouldReduceMotion ? baseScale : 0.08);
      spaceGroup.add(medallionGroup);

      return {
        group: medallionGroup,
        rimMat,
        baseScale,
        angle,
        radiusX,
        radiusY,
        baseY,
        zDepth,
        orbitSpeed: 0.065 + (idx % 4) * 0.02,
        bobPhase: idx * 0.85,
        scatterPos,
        scatterRot,
        delay: idx * 0.065,
      };
    });

    let targetX = 0;
    let targetY = 0;
    let lastScrollY = window.scrollY;
    let scrollWarp = 0;
    let assembleElapsed = 0;
    let wasLoading = isLoadingRef.current;
    let lastHdOpacity = -1;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.75;
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.5;
      if (pixelMat) {
        const rect = container.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
        const ny = -((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
        pixelMat.uniforms.uPointer.value.set(nx * 4.5, ny * 3.2);
      }
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = Math.abs(currentY - lastScrollY);
      lastScrollY = currentY;
      scrollWarp = Math.min(scrollWarp + delta * 0.015, 2.2);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const onReassemble = () => {
      assembleElapsed = 0;
      lastHdOpacity = 0;
      setHdRevealOpacity(0);
    };
    window.addEventListener('deepak:reassemble', onReassemble);

    const onResize = () => {
      if (!container) return;
      const nw = container.clientWidth || window.innerWidth;
      const nh = Math.max(container.clientHeight, 440);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();
    let orbitAccum = 0;

    const easeOutBack = (x: number) => {
      const c1 = 1.45;
      const c3 = c1 + 1;
      return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
    };

      const charWrap = container.closest('.character-container') as HTMLElement | null;

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      const hiddenByTimeline =
        charWrap && (charWrap.style.visibility === 'hidden' || charWrap.style.opacity === '0');
      if (document.hidden || hiddenByTimeline) {
        return;
      }
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      if (!shouldReduceMotion) {
        if (wasLoading && !isLoadingRef.current) {
          wasLoading = false;
          assembleElapsed = 0;
        }
        if (!isLoadingRef.current) {
          assembleElapsed += dt;
        }

        scrollWarp *= 0.92;
        orbitAccum += dt * (1 + scrollWarp * 1.4);

        const scrollDisperse = THREE.MathUtils.clamp(
          window.scrollY / Math.max(window.innerHeight * 1.15, 560),
          0,
          1
        );

        // Smooth camera pull-back as central sphere dissolves into cosmic dust
        camera.position.z = baseCamZ + scrollDisperse * 2.85;
        camera.position.y = -scrollDisperse * 0.35;

        // Animate 3D Pixel-Assemble Portrait Cloud (0 -> 1 over 2.1s) + scroll star-field morph
        const pixelProgress = THREE.MathUtils.clamp(assembleElapsed / 2.1, 0, 1);
        if (pixelMat && pixelPoints) {
          pixelMat.uniforms.uProgress.value = pixelProgress;
          pixelMat.uniforms.uDisperse.value = scrollDisperse;
          pixelMat.uniforms.uTime.value = t;
          pixelPoints.rotation.y = targetX * 0.18;
          pixelPoints.rotation.x = -targetY * 0.14;
        }

        // Cross-fade HD portrait cleanly once pixels assemble (0.78 -> 1.0)
        const nextHdOpacity = THREE.MathUtils.clamp((pixelProgress - 0.78) / 0.22, 0, 1);
        if (Math.abs(nextHdOpacity - lastHdOpacity) > 0.02) {
          lastHdOpacity = nextHdOpacity;
          setHdRevealOpacity(nextHdOpacity);
        }

        starField.rotation.y = t * 0.02 + targetX * 0.18 + scrollDisperse * 0.28;
        starField.rotation.x = targetY * 0.14;
        starField.scale.set(
          1 + scrollDisperse * 0.85,
          1 + scrollDisperse * 0.72,
          1 + scrollWarp * 0.45 + scrollDisperse * 0.85
        );

        ring1.rotation.z = t * 0.14 + scrollWarp * 0.15;
        ring1.scale.setScalar(1 + scrollDisperse * 0.52);
        ring1Mat.opacity = 0.28 * (1 - scrollDisperse * 0.55);
        ring2.rotation.z = -t * 0.18 - scrollWarp * 0.15;
        ring2.scale.setScalar(1 + scrollDisperse * 0.64);
        ring2Mat.opacity = 0.32 * (1 - scrollDisperse * 0.6);
        auraWire.rotation.y = t * 0.08 + scrollWarp * 0.12;
        auraWire.rotation.x = Math.sin(t * 0.3) * 0.12;
        auraWire.scale.setScalar(1 + scrollDisperse * 0.48);
        auraWireMat.opacity = 0.14 * (1 - scrollDisperse * 0.6);

        medallions.forEach((item) => {
          const a = item.angle + orbitAccum * item.orbitSpeed;
          const expand = 1 + scrollDisperse * 0.32;
          const targetPosX = Math.cos(a) * item.radiusX * expand;
          const targetPosY =
            (item.baseY + Math.sin(a * 0.85 + item.bobPhase) * item.radiusY * 0.42) * expand;
          const targetPosZ = item.zDepth + Math.sin(a) * 1.1 - scrollDisperse * 2.5;

          const targetRotY = Math.sin(t * 0.9 + item.bobPhase) * 0.42;
          const targetRotX = Math.cos(t * 0.7 + item.bobPhase) * 0.22;

          const rawP = THREE.MathUtils.clamp((assembleElapsed - item.delay) / 1.35, 0, 1);
          const eased = easeOutBack(rawP);
          const smoothP = 1 - Math.pow(1 - rawP, 3);
          const spiralOffset = Math.sin(rawP * Math.PI) * 1.8;

          item.group.position.x =
            THREE.MathUtils.lerp(item.scatterPos.x, targetPosX, eased) +
            Math.cos(a + Math.PI / 2) * spiralOffset;
          item.group.position.y =
            THREE.MathUtils.lerp(item.scatterPos.y, targetPosY, eased) +
            Math.sin(a + Math.PI / 2) * spiralOffset * 0.4;
          item.group.position.z = THREE.MathUtils.lerp(item.scatterPos.z, targetPosZ, smoothP);

          item.group.rotation.x = THREE.MathUtils.lerp(item.scatterRot.x, targetRotX, smoothP);
          item.group.rotation.y = THREE.MathUtils.lerp(item.scatterRot.y, targetRotY, smoothP);
          item.group.rotation.z = THREE.MathUtils.lerp(item.scatterRot.z, 0, smoothP);

          const scaleVal = THREE.MathUtils.lerp(0.08, item.baseScale, Math.max(eased, 0.05));
          item.group.scale.setScalar(scaleVal);

          const lockPulse =
            rawP > 0.68 && rawP < 1 ? Math.sin(((rawP - 0.68) / 0.32) * Math.PI) * 1.35 : 0;
          item.rimMat.emissiveIntensity = 0.45 + lockPulse;
        });

        spaceGroup.rotation.y += (targetX * 0.24 - spaceGroup.rotation.y) * 0.04;
        spaceGroup.rotation.x += (targetY * 0.16 - spaceGroup.rotation.x) * 0.04;
      } else {
        setHdRevealOpacity(1);
      }

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('deepak:reassemble', onReassemble);
      window.removeEventListener('resize', onResize);
      starGeo.dispose();
      starMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      auraIcoGeo.dispose();
      auraWireGeo.dispose();
      auraWireMat.dispose();
      pixelGeo?.dispose();
      pixelMat?.dispose();
      discFaceGeo.dispose();
      discBackGeo.dispose();
      rimRingGeo.dispose();
      createdTextures.forEach((t) => t.dispose());
      createdMaterials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [cloudData, shouldReduceMotion]);

  return (
    <div className="character-container">
      <div className="character-model flex items-end justify-center">
        <div className="character-rim !opacity-90" />

        <div
          ref={webglRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
        />

        <div
          style={{ perspective: 1100 }}
          className="relative z-[4] pointer-events-none flex flex-col items-center justify-end h-full pt-4 lg:pt-10"
        >
          <motion.div
            style={
              shouldReduceMotion
                ? undefined
                : {
                    rotateX,
                    rotateY,
                    x: shiftX,
                    y: shiftY,
                    transformStyle: 'preserve-3d',
                  }
            }
            className="portrait-3d-subject relative flex items-end justify-center"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 h-12 w-[280px] sm:w-[370px] rounded-full bg-gradient-to-r from-[#7f40ff]/45 via-[#c2a4ff]/70 to-[#7f40ff]/45 blur-xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 h-4 w-[210px] sm:w-[270px] rounded-full border border-[#c2a4ff]/45 shadow-[0_0_24px_rgba(194,164,255,0.5)]"
            />

            {cloudData && (
              <motion.img
                src={cloudData.dataUrl}
                alt="Deepak Kumar in 3D space"
                animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="h-[410px] sm:h-[500px] lg:h-[85vh] max-h-[800px] w-auto object-contain select-none filter contrast-[1.06] brightness-[1.02] saturate-[1.05] drop-shadow-[0_0_40px_rgba(194,164,255,0.45)] transition-opacity duration-300"
                style={{
                  opacity: hdRevealOpacity,
                  WebkitMaskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,1) 82%, rgba(0,0,0,0) 100%)',
                  maskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,1) 82%, rgba(0,0,0,0) 100%)',
                }}
              />
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default HeroPortraitStage;
