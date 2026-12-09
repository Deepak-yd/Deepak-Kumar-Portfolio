import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RGBELoader } from 'three-stdlib';
import { SKILL_GROUPS } from '../data/resume';

const IMAGE_URLS = [
  '/images/react2.webp',
  '/images/next2.webp',
  '/images/node2.webp',
  '/images/express.webp',
  '/images/mongo.webp',
  '/images/mysql.webp',
  '/images/typescript.webp',
  '/images/javascript.webp',
];

interface PhysicsSphere {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  radius: number;
}

const TechStack = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth <= 900;
    if (isMobile) return;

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

    const width = container.clientWidth || window.innerWidth;
    const height = Math.max(container.clientHeight, 540);
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.45;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32.5, width / height, 1, 100);
    camera.position.set(0, 0, 20);

    const ambient = new THREE.AmbientLight(0xffffff, 1.1);
    scene.add(ambient);

    const spot = new THREE.SpotLight(0xffffff, 2.2);
    spot.position.set(20, 20, 25);
    spot.penumbra = 1;
    spot.angle = 0.25;
    scene.add(spot);

    const dir = new THREE.DirectionalLight(0xc2a4ff, 1.8);
    dir.position.set(0, 5, -4);
    scene.add(dir);

    new RGBELoader()
      .setPath('/models/')
      .load('char_enviorment.hdr', (texture) => {
        texture.mapping = THREE.EquirectangularReflectionMapping;
        scene.environment = texture;
        scene.environmentIntensity = 0.55;
      });

    const textureLoader = new THREE.TextureLoader();
    const materials = IMAGE_URLS.map((url) => {
      const tex = textureLoader.load(url);
      return new THREE.MeshPhysicalMaterial({
        map: tex,
        emissive: '#ffffff',
        emissiveMap: tex,
        emissiveIntensity: 0.28,
        metalness: 0.45,
        roughness: 0.85,
        clearcoat: 0.15,
      });
    });

    const sphereGeo = new THREE.SphereGeometry(1, 28, 28);
    const spheres: PhysicsSphere[] = [];
    const scaleChoices = [0.7, 0.95, 0.85, 1, 1];

    for (let i = 0; i < 28; i++) {
      const radius = scaleChoices[i % scaleChoices.length];
      const mat = materials[i % materials.length];
      const mesh = new THREE.Mesh(sphereGeo, mat);
      mesh.scale.setScalar(radius);
      mesh.position.set(
        THREE.MathUtils.randFloatSpread(14),
        THREE.MathUtils.randFloatSpread(8),
        THREE.MathUtils.randFloatSpread(6)
      );
      mesh.rotation.set(0.3, Math.random() * Math.PI, Math.random() * Math.PI);
      scene.add(mesh);
      spheres.push({
        mesh,
        vel: new THREE.Vector3(
          THREE.MathUtils.randFloatSpread(0.03),
          THREE.MathUtils.randFloatSpread(0.03),
          THREE.MathUtils.randFloatSpread(0.02)
        ),
        radius,
      });
    }

    const pointerWorld = new THREE.Vector3(100, 100, 0);
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
      pointerWorld.set(nx * 9.5, ny * 5.2, 0);
    };
    const onPointerLeave = () => {
      pointerWorld.set(100, 100, 0);
    };
    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = Math.max(container.clientHeight, 540);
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
      { threshold: 0.05 }
    );
    visObserver.observe(container);

    const diff = new THREE.Vector3();
    let rafId = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      for (let i = 0; i < spheres.length; i++) {
        const a = spheres[i];

        a.vel.x += -a.mesh.position.x * 0.0018;
        a.vel.y += -a.mesh.position.y * 0.0024;
        a.vel.z += -a.mesh.position.z * 0.0022;

        diff.subVectors(a.mesh.position, pointerWorld);
        const pDist = diff.length();
        const repulseRadius = a.radius + 2.1;
        if (pDist < repulseRadius && pDist > 0.001) {
          diff.normalize().multiplyScalar((repulseRadius - pDist) * 0.05);
          a.vel.add(diff);
        }

        for (let j = i + 1; j < spheres.length; j++) {
          const b = spheres[j];
          diff.subVectors(a.mesh.position, b.mesh.position);
          const dist = diff.length();
          const minDist = a.radius + b.radius + 0.08;
          if (dist < minDist && dist > 0.0001) {
            const overlap = (minDist - dist) * 0.5;
            diff.normalize();
            a.mesh.position.addScaledVector(diff, overlap);
            b.mesh.position.addScaledVector(diff, -overlap);

            const push = overlap * 0.18;
            a.vel.addScaledVector(diff, push);
            b.vel.addScaledVector(diff, -push);
          }
        }

        a.vel.multiplyScalar(0.955);
        a.mesh.position.add(a.vel);
        a.mesh.rotation.x += a.vel.y * 0.35;
        a.mesh.rotation.y += a.vel.x * 0.35 + 0.003;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      visObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);

      sphereGeo.dispose();
      materials.forEach((m) => {
        m.map?.dispose();
        m.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section id="skills" className="section-container py-14 sm:py-20 space-y-10">
      <div className="techstack !h-[62vh] min-h-[460px] !mt-0 !mb-0 hidden md:block rounded-3xl border border-[#363636] bg-[#120d16]/40">
        <h2>My Techstack</h2>
        <div ref={containerRef} className="tech-canvas" />
      </div>

      {/* Clean Scannable Tech Bento Matrix (Desktop & Mobile) */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 md:hidden">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#c2a4ff]">
            05 / Technical Stack
          </p>
          <h2 className="text-3xl font-semibold">My Techstack</h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="rounded-2xl border border-[#363636] bg-[#120d16]/70 p-5 backdrop-blur-md transition-all duration-300 hover:border-[#c2a4ff]/55 hover:shadow-[0_14px_34px_-18px_rgba(194,164,255,0.35)]"
            >
              <div className="flex items-center justify-between mb-3">
                <p className="font-mono text-xs uppercase tracking-wider text-[#c2a4ff]">
                  {group.label}
                </p>
                <span className="font-mono text-[10px] text-[#eae5ec]/45">
                  {group.items.length} skills
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-[#eae5ec]/90 transition hover:border-[#c2a4ff]/55 hover:text-[#c2a4ff]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
