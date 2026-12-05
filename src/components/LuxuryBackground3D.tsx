import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface TowerGroupData {
  group: THREE.Group;
  baseX: number;
  baseY: number;
  baseZ: number;
  baseRotY: number;
  speed: number;
  phase: number;
  floatAmp: number;
}

interface FacetSeed {
  x: number;
  y: number;
  z: number;
  scale: number;
  rotSpeedX: number;
  rotSpeedY: number;
  floatSpeed: number;
  phase: number;
}

// Reusable module-scoped math helpers to avoid per-frame GC allocations
const _dummy = new THREE.Object3D();

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createSoftParticleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, 'rgba(255, 245, 224, 1)');
    grad.addColorStop(0.35, 'rgba(229, 207, 166, 0.78)');
    grad.addColorStop(1, 'rgba(197, 164, 109, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createArchitecturalMonument(
  navyMat: THREE.Material,
  slateMat: THREE.Material,
  goldMat: THREE.Material,
  edgeMat: THREE.LineBasicMaterial,
  scaleFactor: number
): THREE.Group {
  const group = new THREE.Group();

  // 1. Stepped architectural plinth base
  const plinthGeo = new THREE.BoxGeometry(2.6, 0.28, 2.6);
  const plinth = new THREE.Mesh(plinthGeo, slateMat);
  plinth.position.y = 0.14;
  group.add(plinth);

  const subPlinthGeo = new THREE.BoxGeometry(2.15, 0.2, 2.15);
  const subPlinth = new THREE.Mesh(subPlinthGeo, goldMat);
  subPlinth.position.y = 0.38;
  group.add(subPlinth);

  // 2. Primary structural architectural tower core
  const coreGeo = new THREE.BoxGeometry(1.35, 3.6, 1.35);
  const core = new THREE.Mesh(coreGeo, navyMat);
  core.position.set(-0.18, 2.28, 0);
  group.add(core);

  const coreEdges = new THREE.LineSegments(new THREE.EdgesGeometry(coreGeo, 15), edgeMat);
  coreEdges.position.copy(core.position);
  group.add(coreEdges);

  // 3. Asymmetric secondary glass/slate pavilion wing
  const wingGeo = new THREE.BoxGeometry(0.95, 2.35, 1.05);
  const wing = new THREE.Mesh(wingGeo, slateMat);
  wing.position.set(0.62, 1.65, 0.25);
  group.add(wing);

  const wingEdges = new THREE.LineSegments(new THREE.EdgesGeometry(wingGeo, 15), edgeMat);
  wingEdges.position.copy(wing.position);
  group.add(wingEdges);

  // 4. Cantilevered champagne-gold sky-terrace slabs
  const slabGeo = new THREE.BoxGeometry(2.05, 0.1, 1.8);
  const slabMid = new THREE.Mesh(slabGeo, goldMat);
  slabMid.position.set(0.12, 2.55, 0.08);
  group.add(slabMid);

  const slabRoofGeo = new THREE.BoxGeometry(1.75, 0.12, 1.6);
  const slabRoof = new THREE.Mesh(slabRoofGeo, goldMat);
  slabRoof.position.set(-0.08, 4.14, 0);
  group.add(slabRoof);

  // 5. Crown architectural fin & finial spire
  const finGeo = new THREE.BoxGeometry(0.12, 1.35, 1.55);
  const fin = new THREE.Mesh(finGeo, goldMat);
  fin.position.set(-0.62, 4.65, 0);
  group.add(fin);

  const crownRingGeo = new THREE.TorusGeometry(0.55, 0.025, 10, 36);
  const crownRing = new THREE.Mesh(crownRingGeo, goldMat);
  crownRing.rotation.x = Math.PI / 2;
  crownRing.position.set(0, 4.45, 0);
  group.add(crownRing);

  group.scale.setScalar(scaleFactor);
  return group;
}

export const LuxuryBackground3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x102b46, 0.02);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 120);
    camera.position.set(0, 1.2, 14.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    // Mandatory Studio Environment Reflection for metallic champagne gold
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Warm/cool 3-point studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0xbcd6f2, 0x102b46, 1.0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff0d4, 2.3);
    keyLight.position.set(9, 14, 10);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc5a46d, 1.5);
    rimLight.position.set(-10, 6, -8);
    scene.add(rimLight);

    // Shared PBR architectural materials (varied roughness & metalness)
    const navyMat = new THREE.MeshStandardMaterial({
      color: 0x133353,
      metalness: 0.55,
      roughness: 0.34,
      transparent: true,
      opacity: 0.72,
    });

    const slateMat = new THREE.MeshStandardMaterial({
      color: 0x1b4268,
      metalness: 0.25,
      roughness: 0.65,
      transparent: true,
      opacity: 0.64,
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xc5a46d,
      metalness: 0.92,
      roughness: 0.18,
      transparent: true,
      opacity: 0.88,
    });

    const edgeMat = new THREE.LineBasicMaterial({
      color: 0xe5cfa6,
      transparent: true,
      opacity: 0.42,
    });

    // Architectural hero clusters placed cleanly along outer visual flanks
    const monumentConfigs = [
      { x: 6.4, y: -2.4, z: -2.2, rotY: -0.48, scale: 1.08, speed: 0.24, phase: 0.2, floatAmp: 0.28 },
      { x: -6.8, y: -3.2, z: -4.5, rotY: 0.55, scale: 0.92, speed: 0.19, phase: 1.8, floatAmp: 0.22 },
      { x: 3.1, y: 1.8, z: -9.0, rotY: -0.25, scale: 0.75, speed: 0.16, phase: 3.1, floatAmp: 0.18 },
    ];

    const monuments: TowerGroupData[] = monumentConfigs.map((cfg) => {
      const group = createArchitecturalMonument(navyMat, slateMat, goldMat, edgeMat, cfg.scale);
      group.position.set(cfg.x, cfg.y, cfg.z);
      group.rotation.y = cfg.rotY;
      scene.add(group);
      return {
        group,
        baseX: cfg.x,
        baseY: cfg.y,
        baseZ: cfg.z,
        baseRotY: cfg.rotY,
        speed: cfg.speed,
        phase: cfg.phase,
        floatAmp: cfg.floatAmp,
      };
    });

    // Floating architectural compass ring orbiting slowly in background depth
    const orbitalGroup = new THREE.Group();
    const outerRingGeo = new THREE.TorusGeometry(6.8, 0.02, 12, 96);
    const outerRing = new THREE.Mesh(outerRingGeo, goldMat);
    orbitalGroup.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(5.2, 0.015, 10, 84);
    const innerRing = new THREE.Mesh(innerRingGeo, edgeMat);
    innerRing.rotation.x = Math.PI / 5;
    orbitalGroup.add(innerRing);

    orbitalGroup.position.set(2.2, 0.4, -7.5);
    orbitalGroup.rotation.set(Math.PI / 3.2, -0.35, 0.2);
    scene.add(orbitalGroup);

    // Instanced golden architectural octahedron facets (28 instances)
    const facetCount = 28;
    const facetGeo = new THREE.OctahedronGeometry(0.24, 0);
    const facetMat = new THREE.MeshStandardMaterial({
      color: 0xd8ba82,
      metalness: 0.9,
      roughness: 0.2,
      transparent: true,
      opacity: 0.78,
    });
    const instancedFacets = new THREE.InstancedMesh(facetGeo, facetMat, facetCount);
    instancedFacets.frustumCulled = false;

    const facetSeeds: FacetSeed[] = [];
    for (let i = 0; i < facetCount; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const spreadX = side * (3.0 + ((i * 37) % 70) / 10);
      const spreadY = ((i * 53) % 100) / 10 - 5.0;
      const spreadZ = -1.5 - ((i * 29) % 110) / 10;
      const scale = 0.65 + ((i * 19) % 70) / 100;

      facetSeeds.push({
        x: spreadX,
        y: spreadY,
        z: spreadZ,
        scale,
        rotSpeedX: 0.25 + (i % 5) * 0.07,
        rotSpeedY: 0.3 + (i % 4) * 0.08,
        floatSpeed: 0.55 + (i % 6) * 0.1,
        phase: i * 0.7,
      });

      _dummy.position.set(spreadX, spreadY, spreadZ);
      _dummy.scale.setScalar(scale);
      _dummy.updateMatrix();
      instancedFacets.setMatrixAt(i, _dummy.matrix);
    }
    instancedFacets.instanceMatrix.needsUpdate = true;
    scene.add(instancedFacets);

    // Warm champagne-gold ambient dust motes
    const moteCount = 110;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePositions[i * 3] = (((i * 73) % 240) / 10) - 12;
      motePositions[i * 3 + 1] = (((i * 41) % 160) / 10) - 8;
      motePositions[i * 3 + 2] = -((i * 17) % 140) / 10;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
    const moteTexture = createSoftParticleTexture();
    const moteMat = new THREE.PointsMaterial({
      size: 0.26,
      map: moteTexture,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Damped mouse & scroll state
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let targetScrollRatio = 0;
    let currentScrollRatio = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const updateScrollTarget = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - doc.clientHeight);
      targetScrollRatio = Math.min(1, Math.max(0, (window.scrollY || 0) / maxScroll));
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    updateScrollTarget();

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const renderFrame = (elapsed: number, delta: number) => {
      currentMouseX = THREE.MathUtils.damp(currentMouseX, targetMouseX, 3.2, delta);
      currentMouseY = THREE.MathUtils.damp(currentMouseY, targetMouseY, 3.2, delta);
      currentScrollRatio = THREE.MathUtils.damp(currentScrollRatio, targetScrollRatio, 4.0, delta);

      // Gentle camera glide responding to cursor parallax & page scroll
      camera.position.x = currentMouseX * 0.75;
      camera.position.y = 1.2 + currentMouseY * 0.45 - currentScrollRatio * 2.1;
      camera.lookAt(0, -currentScrollRatio * 1.4, -3.5);

      // Animate composite architectural towers
      for (let i = 0; i < monuments.length; i++) {
        const m = monuments[i];
        m.group.position.y =
          m.baseY +
          Math.sin(elapsed * 0.75 + m.phase) * m.floatAmp +
          currentScrollRatio * (i === 0 ? 1.1 : -0.7);
        m.group.rotation.y =
          m.baseRotY + Math.sin(elapsed * m.speed + m.phase) * 0.14 + currentScrollRatio * 0.38;
      }

      // Orbit gold architectural ring
      orbitalGroup.rotation.z = 0.2 + elapsed * 0.07 + currentScrollRatio * 0.6;
      orbitalGroup.rotation.y = -0.35 + currentMouseX * 0.15;

      // Animate instanced facets with zero allocations
      for (let i = 0; i < facetCount; i++) {
        const f = facetSeeds[i];
        _dummy.position.set(
          f.x + Math.cos(elapsed * 0.35 + f.phase) * 0.22,
          f.y + Math.sin(elapsed * f.floatSpeed + f.phase) * 0.38,
          f.z
        );
        _dummy.rotation.set(
          elapsed * f.rotSpeedX + f.phase,
          elapsed * f.rotSpeedY + f.phase,
          0
        );
        _dummy.scale.setScalar(f.scale);
        _dummy.updateMatrix();
        instancedFacets.setMatrixAt(i, _dummy.matrix);
      }
      instancedFacets.instanceMatrix.needsUpdate = true;

      // Subtle upward drift on gold dust motes
      motes.rotation.y = elapsed * 0.025 + currentMouseX * 0.04;
      motes.position.y = Math.sin(elapsed * 0.25) * 0.35 - currentScrollRatio * 0.8;

      renderer.render(scene, camera);
    };

    if (reducedMotion) {
      renderFrame(0, 0.016);
    } else {
      const tick = () => {
        if (disposed) return;
        const delta = Math.min(clock.getDelta(), 0.1);
        const elapsed = clock.getElapsedTime();
        renderFrame(elapsed, delta);
        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = window.requestAnimationFrame(tick);
        }
      };
      frameId = window.requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('resize', onResize);

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh || (obj as THREE.LineSegments).isLineSegments || (obj as THREE.Points).isPoints) {
          const renderable = obj as THREE.Mesh;
          if (renderable.geometry) renderable.geometry.dispose();
        }
      });

      navyMat.dispose();
      slateMat.dispose();
      goldMat.dispose();
      edgeMat.dispose();
      facetGeo.dispose();
      facetMat.dispose();
      moteGeo.dispose();
      moteMat.dispose();
      moteTexture.dispose();
      envTarget.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    />
  );
};
