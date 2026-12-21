import * as THREE from 'three';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

export interface CompressedLoaderBundle {
  loader: GLTFLoader;
  dispose: () => void;
}

/**
 * Configures a Three.js GLTFLoader wired with DRACOLoader and MeshoptDecoder
 * for compressed Blender .glb / .gltf 60fps geometry delivery.
 */
export function createCompressedGLTFLoader(
  dracoDecoderPath = 'https://www.gstatic.com/draco/versioned/decoders/1.5.7/'
): CompressedLoaderBundle {
  const gltfLoader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath(dracoDecoderPath);
  dracoLoader.preload();

  gltfLoader.setDRACOLoader(dracoLoader);
  gltfLoader.setMeshoptDecoder(MeshoptDecoder);

  return {
    loader: gltfLoader,
    dispose: () => {
      dracoLoader.dispose();
    },
  };
}

export interface LiquidGlassMaterialOptions {
  color?: number;
  attenuationColor?: number;
  emissive?: number;
  emissiveIntensity?: number;
  transmission?: number;
  thickness?: number;
  ior?: number;
  iridescence?: number;
  roughness?: number;
}

/**
 * Creates a physically-based refractive liquid glass material with iridescence,
 * clearcoat, and dispersion characteristics tuned for dark cosmic scenes.
 */
export function createLiquidGlassMaterial(
  options: LiquidGlassMaterialOptions = {}
): THREE.MeshPhysicalMaterial {
  // Use single-pass physical iridescence & clearcoat without expensive extra FBO transmission pass
  return new THREE.MeshPhysicalMaterial({
    color: options.color ?? 0xc2a4ff,
    emissive: options.emissive ?? 0x22d3ee,
    emissiveIntensity: options.emissiveIntensity ?? 0.28,
    roughness: options.roughness ?? 0.05,
    metalness: 0.16,
    transmission: options.transmission ?? 0,
    thickness: options.thickness ?? 0.9,
    ior: options.ior ?? 1.48,
    reflectivity: 0.96,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    iridescence: options.iridescence ?? 0.95,
    iridescenceIOR: 1.38,
    envMapIntensity: 2.1,
    attenuationColor: new THREE.Color(options.attenuationColor ?? 0xa855f7),
    attenuationDistance: 2.4,
    transparent: true,
    opacity: 0.68,
  });
}

/**
 * Alpha-preserving EffectComposer ShaderPass implementing RGB Chromatic Aberration
 * edge splitting, micro cosmic film grain, subtle vignette, and halftone pixel-wipe sweep.
 * Strictly preserves background alpha = 0 so overlaid DOM sections beneath remain crystal clear.
 */
export const CosmicOpticsShader = {
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uTime: { value: 0 },
    uChromatic: { value: 0.0 },
    uGrain: { value: 0.0 },
    uWipe: { value: 0 },
    uScrollDisperse: { value: 0 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uChromatic;
    uniform float uGrain;
    uniform float uWipe;
    uniform float uScrollDisperse;
    varying vec2 vUv;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    void main() {
      vec2 centered = vUv - vec2(0.5);
      float radial = length(centered);
      vec2 dir = radial > 0.0001 ? normalize(centered) : vec2(0.0);

      float splitAmount = uChromatic * (0.45 + radial * 1.45 + uScrollDisperse * 1.65);

      vec4 baseTex = texture2D(tDiffuse, vUv);
      vec4 rSample = texture2D(tDiffuse, clamp(vUv + dir * splitAmount, 0.0, 1.0));
      vec4 bSample = texture2D(tDiffuse, clamp(vUv - dir * splitAmount, 0.0, 1.0));

      vec3 color = vec3(rSample.r, baseTex.g, bSample.b);
      float alpha = max(baseTex.a, max(rSample.a, bSample.a) * 0.72);

      // Halftone pixel-wipe accent driven by uWipe during transitions/reassemble
      if (uWipe > 0.01) {
        vec2 cell = fract(vUv * vec2(72.0, 42.0)) - 0.5;
        float dotMask = smoothstep(0.45 * uWipe, 0.05, length(cell));
        color += vec3(0.48, 0.78, 0.98) * dotMask * uWipe * 0.28 * alpha;
      }

      // Micro film grain only where WebGL geometry/particles exist (preserves transparent pixels)
      float grain = (hash12(vUv * 512.0 + fract(uTime * 1.7)) - 0.5) * uGrain;
      color += grain * alpha;

      // Subtle optical falloff vignette on WebGL output without darkening DOM background
      float vig = 1.0 - smoothstep(0.52, 1.08, radial) * 0.14;
      color *= vig;

      gl_FragColor = vec4(color, alpha);
    }
  `,
};
