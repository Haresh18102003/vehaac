import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Model3DType } from '../../types';

interface ThreeVideoCanvasProps {
  modelType: Model3DType;
  currentTime?: number;
  isPlaying?: boolean;
  cameraPreset?: 'cinematic' | 'front' | 'top' | 'closeup';
  playbackSpeed?: number;
  renderMode?: 'shaded' | 'sketch';
  sliderValue?: number;
  secondarySliderValue?: number;
  toggleState?: boolean;
}

export const ThreeVideoCanvas: React.FC<ThreeVideoCanvasProps> = ({
  modelType,
  currentTime = 0,
  isPlaying = true,
  cameraPreset = 'cinematic',
  playbackSpeed = 1,
  renderMode = 'shaded',
  sliderValue,
  secondarySliderValue,
  toggleState = true,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  // References to keep track of animation & scene across renders
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const currentModelGroupRef = useRef<THREE.Group | null>(null);

  // Custom user orbit rotation offsets
  const isDraggingRef = useRef<boolean>(false);
  const previousMousePositionRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const orbitRotationRef = useRef<{ x: number; y: number }>({ x: 0.2, y: 0.3 });
  const zoomLevelRef = useRef<number>(1);
  const initialPinchDistRef = useRef<number | null>(null);
  const initialZoomRef = useRef<number>(1);

  // Props refs to avoid stale closures in requestAnimationFrame loop
  const currentTimeRef = useRef<number>(currentTime);
  const isPlayingRef = useRef<boolean>(isPlaying);
  const playbackSpeedRef = useRef<number>(playbackSpeed);
  const sliderValueRef = useRef<number | undefined>(sliderValue);
  const secondarySliderValueRef = useRef<number | undefined>(secondarySliderValue);
  const toggleStateRef = useRef<boolean>(toggleState);

  currentTimeRef.current = currentTime;
  isPlayingRef.current = isPlaying;
  playbackSpeedRef.current = playbackSpeed;
  sliderValueRef.current = sliderValue;
  secondarySliderValueRef.current = secondarySliderValue;
  toggleStateRef.current = toggleState;

  // Initialize Three.js Scene once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0f1d);
    sceneRef.current = scene;

    // Subtle space grid & floor reference
    const gridHelper = new THREE.GridHelper(32, 32, 0x1e3a8a, 0x0f172a);
    gridHelper.position.y = -4.5;
    scene.add(gridHelper);

    // Starfield particles for cinematic atmosphere
    const starGeo = new THREE.BufferGeometry();
    const starCount = 350;
    const starCoords = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
      starCoords[i] = (Math.random() - 0.5) * 80;
      starCoords[i + 1] = (Math.random() - 0.5) * 60;
      starCoords[i + 2] = (Math.random() - 0.5) * 80;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starCoords, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0x64748b,
      size: 0.25,
      transparent: true,
      opacity: 0.7,
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 2, 16);
    cameraRef.current = camera;

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    rendererRef.current = renderer;

    container.appendChild(renderer.domElement);

    // 4. Lights Rig
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.95);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0x38bdf8, 2.2);
    dirLight1.position.set(12, 16, 12);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xf43f5e, 1.4);
    dirLight2.position.set(-12, -8, -10);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0xffffff, 1.6, 35);
    pointLight.position.set(0, 4, 10);
    scene.add(pointLight);

    // 5. Mouse Interaction Handlers
    const onMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;
      const deltaX = e.clientX - previousMousePositionRef.current.x;
      const deltaY = e.clientY - previousMousePositionRef.current.y;

      orbitRotationRef.current.y += deltaX * 0.008;
      orbitRotationRef.current.x = Math.max(
        -Math.PI / 2.5,
        Math.min(Math.PI / 2.5, orbitRotationRef.current.x + deltaY * 0.008)
      );

      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDraggingRef.current = false;
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      zoomLevelRef.current = Math.max(0.4, Math.min(2.5, zoomLevelRef.current + e.deltaY * 0.001));
    };

    // Enhanced Multi-Touch Support (1-finger orbit, 2-finger pinch-to-zoom)
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDraggingRef.current = true;
        initialPinchDistRef.current = null;
        previousMousePositionRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      } else if (e.touches.length === 2) {
        isDraggingRef.current = false;
        const dist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        initialPinchDistRef.current = dist;
        initialZoomRef.current = zoomLevelRef.current;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1 && isDraggingRef.current) {
        const deltaX = e.touches[0].clientX - previousMousePositionRef.current.x;
        const deltaY = e.touches[0].clientY - previousMousePositionRef.current.y;

        orbitRotationRef.current.y += deltaX * 0.01;
        orbitRotationRef.current.x = Math.max(
          -Math.PI / 2.5,
          Math.min(Math.PI / 2.5, orbitRotationRef.current.x + deltaY * 0.01)
        );

        previousMousePositionRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      } else if (e.touches.length === 2 && initialPinchDistRef.current) {
        const currentDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        if (currentDist > 10) {
          const ratio = initialPinchDistRef.current / currentDist;
          zoomLevelRef.current = Math.max(0.4, Math.min(2.5, initialZoomRef.current * ratio));
        }
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (e.touches.length === 0) {
        isDraggingRef.current = false;
        initialPinchDistRef.current = null;
      } else if (e.touches.length === 1) {
        isDraggingRef.current = true;
        initialPinchDistRef.current = null;
        previousMousePositionRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    container.addEventListener('wheel', onWheel, { passive: false });
    container.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);

    // Resize Observer
    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries[0]) return;
      const { width, height } = entries[0].contentRect;
      if (cameraRef.current && rendererRef.current && width > 0 && height > 0) {
        cameraRef.current.aspect = width / height;
        cameraRef.current.updateProjectionMatrix();
        rendererRef.current.setSize(width, height);
      }
    });
    resizeObserver.observe(container);

    // Cleanup
    return () => {
      resizeObserver.disconnect();
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      container.removeEventListener('wheel', onWheel);
      container.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);

      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }

      starGeo.dispose();
      starMat.dispose();

      if (rendererRef.current?.domElement && rendererRef.current.domElement.parentNode) {
        rendererRef.current.domElement.parentNode.removeChild(rendererRef.current.domElement);
      }
      rendererRef.current?.dispose();
    };
  }, []);

  // Handle Model Generation & Switching (including renderMode changes)
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    // Set background: Blueprint Navy for Sketch Mode, Dark Space for Shaded Mode
    scene.background = new THREE.Color(renderMode === 'sketch' ? 0x040e24 : 0x0a0f1d);

    if (currentModelGroupRef.current) {
      scene.remove(currentModelGroupRef.current);
      disposeGroup(currentModelGroupRef.current);
      currentModelGroupRef.current = null;
    }

    orbitRotationRef.current = { x: 0.15, y: 0.25 };
    zoomLevelRef.current = 1;

    const modelGroup = createSubjectModel(modelType, renderMode);
    scene.add(modelGroup);
    currentModelGroupRef.current = modelGroup;
  }, [modelType, renderMode]);

  // Main Animation & Render Loop
  useEffect(() => {
    let internalClock = currentTime;

    const animate = () => {
      const scene = sceneRef.current;
      const camera = cameraRef.current;
      const renderer = rendererRef.current;
      const model = currentModelGroupRef.current;

      if (scene && camera && renderer) {
        if (isPlayingRef.current) {
          internalClock += (1 / 60) * playbackSpeedRef.current;
        } else {
          internalClock = currentTimeRef.current;
        }

        const t = internalClock;

        // Camera Presets
        let baseRadius = 15 * zoomLevelRef.current;
        let baseHeight = 2;

        if (cameraPreset === 'top') {
          baseHeight = 18 * zoomLevelRef.current;
          baseRadius = 4 * zoomLevelRef.current;
        } else if (cameraPreset === 'closeup') {
          baseRadius = 8 * zoomLevelRef.current;
          baseHeight = 0.5;
        } else if (cameraPreset === 'front') {
          baseRadius = 13 * zoomLevelRef.current;
          baseHeight = 0;
        }

        let rotY = orbitRotationRef.current.y;
        if (!isDraggingRef.current && cameraPreset === 'cinematic') {
          rotY += t * 0.15;
        }

        const rotX = orbitRotationRef.current.x;
        const camX = baseRadius * Math.sin(rotY) * Math.cos(rotX);
        const camZ = baseRadius * Math.cos(rotY) * Math.cos(rotX);
        const camY = baseHeight + baseRadius * Math.sin(rotX);

        camera.position.set(camX, camY, camZ);
        camera.lookAt(0, 0, 0);

        if (model) {
          updateModelAnimations(
            model,
            modelType,
            t,
            sliderValueRef.current,
            secondarySliderValueRef.current,
            toggleStateRef.current,
            renderMode
          );
        }

        renderer.render(scene, camera);
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [modelType, cameraPreset, renderMode]);

  const handleZoomIn = (e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
    zoomLevelRef.current = Math.max(0.4, zoomLevelRef.current - 0.2);
  };

  const handleZoomOut = (e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
    zoomLevelRef.current = Math.min(2.5, zoomLevelRef.current + 0.2);
  };

  const handleResetOrientation = (e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
    orbitRotationRef.current = { x: 0.15, y: 0.25 };
    zoomLevelRef.current = 1;
  };

  return (
    <div
      ref={mountRef}
      className={`w-full h-full min-h-[320px] xs:min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing relative select-none touch-none ${
        renderMode === 'sketch' ? 'border-2 border-cyan-500/40 shadow-[0_0_25px_rgba(6,182,212,0.15)]' : ''
      }`}
    >
      {/* Top Status & Mode Indicator */}
      <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 bg-slate-900/85 backdrop-blur-md px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg border border-slate-700/70 text-[10px] sm:text-[11px] font-medium text-slate-300 flex items-center gap-2 pointer-events-none shadow-md z-10">
        <span className="font-semibold text-white">
          {renderMode === 'sketch' ? '3D Technical Sketch' : '3D Realistic Model'}
        </span>
        <span className="text-slate-400 hidden md:inline">• Drag to Orbit • Pinch/Wheel to Zoom</span>
      </div>

      {/* Touch & Desktop Zoom Controls Overlay (Bottom-Right) */}
      <div className="absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3 flex items-center gap-1.5 bg-slate-950/85 backdrop-blur-md p-1 rounded-xl border border-slate-800 shadow-lg z-10">
        <button
          onClick={handleZoomIn}
          onTouchStart={(e) => e.stopPropagation()}
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-slate-800 hover:bg-slate-700 active:bg-slate-600 text-white font-bold text-sm flex items-center justify-center transition-colors cursor-pointer border border-slate-700/60"
          title="Zoom In (or pinch out)"
          aria-label="Zoom In"
        >
          +
        </button>
        <button
          onClick={handleZoomOut}
          onTouchStart={(e) => e.stopPropagation()}
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-slate-800 hover:bg-slate-700 active:bg-slate-600 text-white font-bold text-sm flex items-center justify-center transition-colors cursor-pointer border border-slate-700/60"
          title="Zoom Out (or pinch in)"
          aria-label="Zoom Out"
        >
          −
        </button>
        <button
          onClick={handleResetOrientation}
          onTouchStart={(e) => e.stopPropagation()}
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-slate-800 hover:bg-slate-700 active:bg-slate-600 text-slate-300 hover:text-white font-bold text-xs flex items-center justify-center transition-colors cursor-pointer border border-slate-700/60"
          title="Reset 3D View"
          aria-label="Reset View"
        >
          ↺
        </button>
      </div>

      {/* Gesture Hint for Mobile Users (Bottom-Left) */}
      <div className="absolute bottom-2.5 left-2.5 sm:bottom-3 sm:left-3 bg-slate-950/70 backdrop-blur-xs px-2 py-1 rounded-lg text-[10px] text-slate-400 pointer-events-none sm:hidden border border-slate-800/60">
        👆 1-finger rotate • ✌️ 2-finger pinch
      </div>
    </div>
  );
};

// ==========================================
// PROCEDURAL 3D SUBJECT MODELS FACTORY
// ==========================================

function createSubjectModel(modelType: Model3DType, renderMode: 'shaded' | 'sketch' = 'shaded'): THREE.Group {
  const group = new THREE.Group();
  group.name = modelType;

  switch (modelType) {
    case 'heart-3d': {
      // 1. BIOLOGY: 3D ANATOMICAL BEATING HEART
      const heartMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.35, metalness: 0.1 });
      const bodyGeo = new THREE.SphereGeometry(2.4, 32, 32);
      bodyGeo.scale(1, 1.4, 0.9);
      const heartBody = new THREE.Mesh(bodyGeo, heartMat);
      heartBody.position.set(0, -0.5, 0);
      group.add(heartBody);

      const raMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.4 });
      const raGeo = new THREE.SphereGeometry(1.2, 24, 24);
      raGeo.scale(0.9, 1.2, 0.9);
      const rightAtrium = new THREE.Mesh(raGeo, raMat);
      rightAtrium.position.set(-1.6, 1.4, 0.3);
      group.add(rightAtrium);

      const laMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.4 });
      const laGeo = new THREE.SphereGeometry(1.2, 24, 24);
      laGeo.scale(0.9, 1.2, 0.9);
      const leftAtrium = new THREE.Mesh(laGeo, laMat);
      leftAtrium.position.set(1.6, 1.4, -0.2);
      group.add(leftAtrium);

      const aortaCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.3, 0.8, 0),
        new THREE.Vector3(0.5, 2.8, 0.2),
        new THREE.Vector3(0, 3.4, 0),
        new THREE.Vector3(-1.4, 2.9, -0.6),
        new THREE.Vector3(-1.8, 1.0, -1.0),
      ]);
      const aortaGeo = new THREE.TubeGeometry(aortaCurve, 40, 0.48, 16, false);
      const aortaMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.25, metalness: 0.2 });
      group.add(new THREE.Mesh(aortaGeo, aortaMat));

      [-0.4, 0, 0.4].forEach((offset, idx) => {
        const branchGeo = new THREE.CylinderGeometry(0.12, 0.12, 1.0, 16);
        const branch = new THREE.Mesh(branchGeo, aortaMat);
        branch.position.set(offset + 0.2, 3.6, idx * 0.1);
        branch.rotation.z = -0.15 * idx;
        group.add(branch);
      });

      const particleCount = 60;
      const particleGeo = new THREE.BufferGeometry();
      const pos = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount * 3; i += 3) {
        pos[i] = (Math.random() - 0.5) * 5;
        pos[i + 1] = (Math.random() - 0.5) * 6;
        pos[i + 2] = (Math.random() - 0.5) * 4;
      }
      particleGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const bloodParticles = new THREE.Points(
        particleGeo,
        new THREE.PointsMaterial({ color: 0xf87171, size: 0.18, transparent: true, opacity: 0.8 })
      );
      bloodParticles.name = 'blood-particles';
      group.add(bloodParticles);
      break;
    }

    case 'chloroplast-3d': {
      // 2. BIOLOGY: 3D PLANT CHLOROPLAST & THYLAKOID GRANA
      // Outer translucent membrane cutaway
      const outerGeo = new THREE.SphereGeometry(3.2, 32, 32);
      outerGeo.scale(1.4, 0.9, 1.0);
      const outerMat = new THREE.MeshStandardMaterial({
        color: 0x15803d,
        transparent: true,
        opacity: 0.45,
        roughness: 0.2,
      });
      group.add(new THREE.Mesh(outerGeo, outerMat));

      // Inner stroma fluid matrix
      const stromaGeo = new THREE.SphereGeometry(2.8, 24, 24);
      stromaGeo.scale(1.3, 0.8, 0.9);
      const stromaMat = new THREE.MeshStandardMaterial({
        color: 0x86efac,
        transparent: true,
        opacity: 0.25,
        wireframe: true,
      });
      group.add(new THREE.Mesh(stromaGeo, stromaMat));

      // Stacked Thylakoids (Grana)
      const granaGroup = new THREE.Group();
      granaGroup.name = 'grana-group';
      const thylakoidMat = new THREE.MeshStandardMaterial({
        color: 0x16a34a,
        roughness: 0.3,
        metalness: 0.1,
      });

      const granaPositions = [
        [-1.8, 0, -0.4],
        [-0.6, 0.2, 0.5],
        [0.8, -0.1, -0.5],
        [1.8, 0.1, 0.3],
        [0, -0.4, 0],
      ];

      granaPositions.forEach(([gx, gy, gz]) => {
        const stackHeight = 5;
        for (let s = 0; s < stackHeight; s++) {
          const discGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.14, 20);
          const disc = new THREE.Mesh(discGeo, thylakoidMat);
          disc.position.set(gx, gy + (s - 2) * 0.22, gz);
          granaGroup.add(disc);
        }
      });
      group.add(granaGroup);

      // Incoming solar photon rays
      const photonGeo = new THREE.BufferGeometry();
      const photonPos = new Float32Array(45 * 3);
      for (let i = 0; i < 45 * 3; i += 3) {
        photonPos[i] = (Math.random() - 0.5) * 6;
        photonPos[i + 1] = Math.random() * 3 + 2;
        photonPos[i + 2] = (Math.random() - 0.5) * 5;
      }
      photonGeo.setAttribute('position', new THREE.BufferAttribute(photonPos, 3));
      const photonMat = new THREE.PointsMaterial({ color: 0xfacc15, size: 0.22 });
      const photons = new THREE.Points(photonGeo, photonMat);
      photons.name = 'photon-beams';
      group.add(photons);
      break;
    }

    case 'respiratory-lungs-3d': {
      // 3. BIOLOGY: REALISTIC ANATOMICAL HUMAN LUNGS, BRONCHIAL TREE, DIAPHRAGM & ALVEOLI
      const { colorMap, bumpMap, roughnessMap } = createLungPleuralTextures();
      const diaphragmMap = createMuscleFiberTexture();

      const lungMat = new THREE.MeshPhysicalMaterial({
        map: colorMap,
        bumpMap,
        bumpScale: 0.045,
        roughnessMap,
        roughness: 0.52,
        metalness: 0.0,
        clearcoat: 0.28,
        clearcoatRoughness: 0.42,
        color: 0xffffff,
      });

      const innerLobeMat = new THREE.MeshPhysicalMaterial({
        map: colorMap,
        bumpMap,
        bumpScale: 0.035,
        roughness: 0.56,
        metalness: 0.0,
        clearcoat: 0.2,
        clearcoatRoughness: 0.48,
        color: 0xf4c7c4,
      });

      const fissureLineMat = new THREE.LineBasicMaterial({
        color: 0x6b262d,
        transparent: true,
        opacity: 0.85,
      });

      const cartilageMat = new THREE.MeshStandardMaterial({
        color: 0xd9e1ea,
        roughness: 0.46,
        metalness: 0.04,
      });

      const tracheaWallMat = new THREE.MeshStandardMaterial({
        color: 0xc99ca0,
        roughness: 0.62,
        metalness: 0.0,
      });

      const airwayMat = new THREE.MeshStandardMaterial({
        color: 0xd6d3cb,
        roughness: 0.5,
        metalness: 0.02,
      });

      const pulmonaryArteryMat = new THREE.MeshStandardMaterial({
        color: 0x3b6fa8,
        roughness: 0.42,
        metalness: 0.05,
      });

      const pulmonaryVeinMat = new THREE.MeshStandardMaterial({
        color: 0xb93845,
        roughness: 0.42,
        metalness: 0.05,
      });

      // Helper to sculpt realistic anatomical lung contours (rounded apex, wide concave base,
      // flattened medial face, optional cardiac notch on anatomical left [+x viewer's right])
      const buildLungShell = (
        isLeftLung: boolean,
        yMin: number,
        yMax: number,
        xScale: number,
        zScale: number,
        colorTint = 0xffffff
      ): THREE.Mesh => {
        const geo = new THREE.SphereGeometry(1, 38, 30);
        const pos = geo.attributes.position;
        const sideSign = isLeftLung ? 1 : -1; // Viewer front: right lung at -x, left lung at +x

        for (let i = 0; i < pos.count; i++) {
          let nx = pos.getX(i);
          let ny = pos.getY(i);
          let nz = pos.getZ(i);

          // Normalized height t in [0 (base), 1 (apex)]
          const hNorm = (ny + 1) * 0.5;

          // Taper smoothly toward a blunt rounded apex, broader across lower thoracic cage
          const widthProfile =
            0.34 + 0.86 * Math.sin(Math.pow(1 - hNorm, 0.72) * Math.PI * 0.76);
          const depthProfile =
            0.46 + 0.66 * Math.sin(Math.pow(1 - hNorm, 0.75) * Math.PI * 0.74);

          let x = nx * xScale * widthProfile;
          let z = nz * zScale * depthProfile;

          // Gently flatten the medial (inner) wall facing the mediastinum
          const isMedial = nx * sideSign < 0;
          if (isMedial) {
            x *= 0.52;
            // Subtle hilum indentation on medial middle
            const hilumBell = Math.exp(-Math.pow((hNorm - 0.52) / 0.22, 2));
            x += sideSign * hilumBell * 0.14;
          }

          // Carve authentic cardiac notch on the anatomical LEFT lung (+x, medial lower-front)
          if (isLeftLung && nx < 0.05 && hNorm < 0.56) {
            const notchH = Math.sin(Math.min(1, (0.56 - hNorm) / 0.42) * Math.PI);
            const notchFront = Math.max(0, (nz + 0.5) / 1.5);
            const notchAmount = notchH * notchFront * 0.62 * Math.max(0, 1 - Math.abs(nx + 0.5));
            x += notchAmount;
            z -= notchAmount * 0.18;
          }

          // Subtle convex costal rib slope outward on lower-lateral edge
          if (!isMedial) {
            x += sideSign * 0.08 * Math.sin((1 - hNorm) * Math.PI * 0.8);
          }

          // Concave diaphragmatic base (cups cleanly over diaphragm dome)
          let y = THREE.MathUtils.lerp(yMin, yMax, hNorm);
          if (ny < -0.58) {
            const baseBlend = Math.min(1, (-0.58 - ny) / 0.42);
            const radial = Math.min(1, Math.hypot(nx, nz));
            // Arch center upward slightly so edges form sharp costophrenic border
            y += baseBlend * (0.52 * (1 - radial * radial * 0.78));
          }

          // Natural slight backward drape of posterior lung border
          z -= (1 - hNorm) * 0.14 * (nz < 0 ? 1.25 : 0.4);

          // Tiny organic surface undulation for realistic soft tissue
          const ripple =
            Math.sin(nx * 5.2 + ny * 3.8) * 0.022 +
            Math.cos(nz * 6.0 - ny * 4.2) * 0.018;
          x += nx * ripple;
          z += nz * ripple;

          pos.setXYZ(i, x, y, z);
        }

        geo.computeVertexNormals();
        const mat = colorTint === 0xffffff ? lungMat : innerLobeMat;
        const mesh = new THREE.Mesh(geo, mat);
        mesh.userData.isLungShell = true;
        return mesh;
      };

      // Helper to build recessed anatomical interlobar fissure contour curves on the outer lung surface
      const buildFissureCurve = (points: THREE.Vector3[], name: string): THREE.Line => {
        const curve = new THREE.CatmullRomCurve3(points);
        const lineGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(32));
        const line = new THREE.Line(lineGeo, fissureLineMat);
        line.name = name;
        line.userData.isFissure = true;
        return line;
      };

      // --- LARYNX & TRACHEA WITH C-SHAPED CARTILAGE RINGS ---
      const airwayGroup = new THREE.Group();
      airwayGroup.name = 'airway-tree';

      // Thyroid cartilage (larynx shield)
      const larynxGeo = new THREE.CylinderGeometry(0.46, 0.36, 0.62, 22);
      larynxGeo.scale(1.06, 1.0, 0.92);
      const larynx = new THREE.Mesh(larynxGeo, cartilageMat);
      larynx.position.set(0, 3.65, 0.08);
      larynx.userData.sketchColor = 0x7dd3fc;
      airwayGroup.add(larynx);

      // Cricoid cartilage ring
      const cricoid = new THREE.Mesh(
        new THREE.TorusGeometry(0.37, 0.08, 10, 24),
        cartilageMat
      );
      cricoid.position.set(0, 3.24, 0.04);
      cricoid.rotation.x = Math.PI / 2;
      cricoid.userData.sketchColor = 0xbae6fd;
      airwayGroup.add(cricoid);

      // Main tracheal tube (muscular/fibrous wall behind cartilage rings)
      const tracheaCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 3.22, 0.02),
        new THREE.Vector3(0, 2.35, -0.02),
        new THREE.Vector3(0, 1.38, -0.06),
      ]);
      const tracheaMesh = new THREE.Mesh(
        new THREE.TubeGeometry(tracheaCurve, 18, 0.31, 18, false),
        tracheaWallMat
      );
      tracheaMesh.userData.sketchColor = 0x93c5fd;
      airwayGroup.add(tracheaMesh);

      // 13 distinct C-shaped hyaline cartilage rings wrapping front & sides
      for (let r = 0; r < 13; r++) {
        const frac = r / 12;
        const pt = tracheaCurve.getPoint(frac);
        const ringGeo = new THREE.TorusGeometry(0.325, 0.044, 8, 22, Math.PI * 1.48);
        const ring = new THREE.Mesh(ringGeo, cartilageMat);
        ring.position.copy(pt);
        ring.rotation.x = Math.PI / 2;
        // Center open posterior trachealis gap toward -z
        ring.rotation.z = -Math.PI * 0.24;
        ring.userData.sketchColor = 0xe0f2fe;
        airwayGroup.add(ring);
      }

      // Carina bifurcation saddle
      const carina = new THREE.Mesh(
        new THREE.SphereGeometry(0.32, 16, 14),
        cartilageMat
      );
      carina.scale.set(1.18, 0.85, 0.92);
      carina.position.set(0, 1.32, -0.06);
      airwayGroup.add(carina);

      // Helper for smooth branching bronchi tubes with optional rings
      const addBronchus = (
        pts: THREE.Vector3[],
        radiusStart: number,
        radiusEnd: number,
        ringCount: number
      ) => {
        const curve = new THREE.CatmullRomCurve3(pts);
        const segs = 14;
        const tubeGeo = new THREE.TubeGeometry(curve, segs, radiusStart, 12, false);
        // Taper tube radius smoothly along its length
        const tPos = tubeGeo.attributes.position;
        const radial = 12;
        for (let i = 0; i <= segs; i++) {
          const u = i / segs;
          const center = curve.getPointAt(u);
          const scale = THREE.MathUtils.lerp(1, radiusEnd / radiusStart, u);
          for (let j = 0; j <= radial; j++) {
            const idx = i * (radial + 1) + j;
            tPos.setXYZ(
              idx,
              center.x + (tPos.getX(idx) - center.x) * scale,
              center.y + (tPos.getY(idx) - center.y) * scale,
              center.z + (tPos.getZ(idx) - center.z) * scale
            );
          }
        }
        tubeGeo.computeVertexNormals();
        const mesh = new THREE.Mesh(tubeGeo, airwayMat);
        mesh.userData.sketchColor = 0x7dd3fc;
        airwayGroup.add(mesh);

        // Cartilage rings along primary bronchi
        for (let r = 1; r <= ringCount; r++) {
          const u = r / (ringCount + 1);
          const center = curve.getPointAt(u);
          const tangent = curve.getTangentAt(u).normalize();
          const rad = THREE.MathUtils.lerp(radiusStart, radiusEnd, u) + 0.015;
          const rMesh = new THREE.Mesh(
            new THREE.TorusGeometry(rad, 0.032, 7, 16),
            cartilageMat
          );
          rMesh.position.copy(center);
          rMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tangent);
          rMesh.userData.sketchColor = 0xe0f2fe;
          airwayGroup.add(rMesh);
        }
      };

      // Right primary bronchus (anatomically wider, shorter, steeper -> viewer left -x)
      addBronchus(
        [
          new THREE.Vector3(-0.08, 1.32, -0.05),
          new THREE.Vector3(-0.72, 0.94, -0.08),
          new THREE.Vector3(-1.32, 0.56, -0.02),
        ],
        0.24,
        0.16,
        4
      );
      // Right lobar (secondary) bronchi (3 branches for Superior, Middle, Inferior lobes)
      addBronchus(
        [
          new THREE.Vector3(-1.12, 0.7, -0.04),
          new THREE.Vector3(-1.62, 1.15, 0.1),
          new THREE.Vector3(-1.95, 1.55, 0.16),
        ],
        0.13,
        0.07,
        0
      );
      addBronchus(
        [
          new THREE.Vector3(-1.26, 0.58, 0.0),
          new THREE.Vector3(-1.82, 0.25, 0.36),
          new THREE.Vector3(-2.15, -0.1, 0.52),
        ],
        0.12,
        0.06,
        0
      );
      addBronchus(
        [
          new THREE.Vector3(-1.28, 0.55, -0.04),
          new THREE.Vector3(-1.72, -0.32, -0.16),
          new THREE.Vector3(-1.96, -1.08, -0.22),
        ],
        0.14,
        0.07,
        0
      );

      // Left primary bronchus (slightly narrower, longer, gentler angle -> viewer right +x)
      addBronchus(
        [
          new THREE.Vector3(0.08, 1.32, -0.05),
          new THREE.Vector3(0.84, 0.98, -0.08),
          new THREE.Vector3(1.48, 0.52, -0.04),
        ],
        0.21,
        0.15,
        5
      );
      // Left lobar (secondary) bronchi (2 branches for Superior & Inferior lobes)
      addBronchus(
        [
          new THREE.Vector3(1.32, 0.62, -0.02),
          new THREE.Vector3(1.88, 1.1, 0.12),
          new THREE.Vector3(2.14, 1.58, 0.16),
        ],
        0.13,
        0.065,
        0
      );
      addBronchus(
        [
          new THREE.Vector3(1.42, 0.54, -0.05),
          new THREE.Vector3(1.94, -0.22, -0.14),
          new THREE.Vector3(2.12, -1.02, -0.2),
        ],
        0.13,
        0.065,
        0
      );

      // Pulmonary vessels (artery & vein trunks entering medial hilum)
      const leftPulmArt = new THREE.Mesh(
        new THREE.TubeGeometry(
          new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.22, 0.62, 0.25),
            new THREE.Vector3(-0.92, 0.56, 0.18),
            new THREE.Vector3(-1.42, 0.42, 0.08),
          ]),
          10,
          0.11,
          10,
          false
        ),
        pulmonaryArteryMat
      );
      leftPulmArt.userData.sketchColor = 0x3b82f6;
      airwayGroup.add(leftPulmArt);

      const rightPulmArt = new THREE.Mesh(
        new THREE.TubeGeometry(
          new THREE.CatmullRomCurve3([
            new THREE.Vector3(0.22, 0.68, 0.22),
            new THREE.Vector3(0.95, 0.6, 0.16),
            new THREE.Vector3(1.52, 0.44, 0.06),
          ]),
          10,
          0.105,
          10,
          false
        ),
        pulmonaryArteryMat
      );
      rightPulmArt.userData.sketchColor = 0x3b82f6;
      airwayGroup.add(rightPulmArt);

      const leftPulmVein = new THREE.Mesh(
        new THREE.TubeGeometry(
          new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.22, 0.22, 0.3),
            new THREE.Vector3(-0.88, 0.12, 0.2),
            new THREE.Vector3(-1.38, -0.04, 0.06),
          ]),
          10,
          0.095,
          10,
          false
        ),
        pulmonaryVeinMat
      );
      leftPulmVein.userData.sketchColor = 0xf43f5e;
      airwayGroup.add(leftPulmVein);

      const rightPulmVein = new THREE.Mesh(
        new THREE.TubeGeometry(
          new THREE.CatmullRomCurve3([
            new THREE.Vector3(0.22, 0.26, 0.28),
            new THREE.Vector3(0.92, 0.18, 0.18),
            new THREE.Vector3(1.48, 0.02, 0.05),
          ]),
          10,
          0.095,
          10,
          false
        ),
        pulmonaryVeinMat
      );
      rightPulmVein.userData.sketchColor = 0xf43f5e;
      airwayGroup.add(rightPulmVein);

      group.add(airwayGroup);

      // --- EXPANDING / CONTRACTING REALISTIC LUNG LOBES ---
      const lungsGroup = new THREE.Group();
      lungsGroup.name = 'lung-lobes';

      // Right Lung (anatomical right = viewer left, -x): broader, slightly shorter, 3 lobes
      const rightLungGroup = new THREE.Group();
      rightLungGroup.name = 'lung-right';
      rightLungGroup.position.set(-1.92, 0.08, 0);

      const rMain = buildLungShell(false, -2.02, 2.52, 1.56, 1.24);
      rightLungGroup.add(rMain);

      // Subtle distinct sculpted lobe cushions along anterior surface to give palpable anatomical depth
      const rHorizontalFissure = buildFissureCurve(
        [
          new THREE.Vector3(-0.56, 0.34, 0.72),
          new THREE.Vector3(-1.12, 0.32, 0.92),
          new THREE.Vector3(-1.46, 0.36, 0.36),
          new THREE.Vector3(-1.32, 0.42, -0.25),
        ],
        'right-horizontal-fissure'
      );
      // Offset fissure gently outward to hug shell cleanly
      rHorizontalFissure.position.set(0.14, 0, 0.06);
      rightLungGroup.add(rHorizontalFissure);

      const rObliqueFissure = buildFissureCurve(
        [
          new THREE.Vector3(-0.42, -1.62, 0.82),
          new THREE.Vector3(-0.98, -0.96, 0.98),
          new THREE.Vector3(-1.44, -0.1, 0.62),
          new THREE.Vector3(-1.32, 0.88, -0.35),
          new THREE.Vector3(-0.62, 1.62, -0.78),
        ],
        'right-oblique-fissure'
      );
      rObliqueFissure.position.set(0.08, 0.02, 0.04);
      rightLungGroup.add(rObliqueFissure);

      // Subtle indented shadow bands so the 3 right lobes read unmistakably in shaded mode too
      const addFissureGroove = (
        parent: THREE.Group,
        points: THREE.Vector3[],
        radius: number,
        offset: THREE.Vector3
      ) => {
        const grooveMat = new THREE.MeshStandardMaterial({
          color: 0x7f3038,
          roughness: 0.78,
          metalness: 0.0,
          transparent: true,
          opacity: 0.65,
        });
        const gMesh = new THREE.Mesh(
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 28, radius, 8, false),
          grooveMat
        );
        gMesh.position.copy(offset);
        gMesh.userData.isFissureGroove = true;
        parent.add(gMesh);
      };

      addFissureGroove(
        rightLungGroup,
        [
          new THREE.Vector3(-0.56, 0.34, 0.72),
          new THREE.Vector3(-1.12, 0.32, 0.92),
          new THREE.Vector3(-1.42, 0.36, 0.34),
          new THREE.Vector3(-1.26, 0.42, -0.25),
        ],
        0.026,
        new THREE.Vector3(0.14, 0, 0.04)
      );
      addFissureGroove(
        rightLungGroup,
        [
          new THREE.Vector3(-0.42, -1.62, 0.8),
          new THREE.Vector3(-0.98, -0.96, 0.96),
          new THREE.Vector3(-1.41, -0.1, 0.6),
          new THREE.Vector3(-1.29, 0.88, -0.34),
          new THREE.Vector3(-0.62, 1.6, -0.76),
        ],
        0.028,
        new THREE.Vector3(0.08, 0.02, 0.02)
      );

      // Small soft right middle-lobe bevel cap for added front realism
      const rMidCapGeo = new THREE.SphereGeometry(0.68, 22, 18);
      rMidCapGeo.scale(1.18, 0.56, 0.52);
      const rMidCap = new THREE.Mesh(rMidCapGeo, innerLobeMat);
      rMidCap.position.set(-0.52, -0.38, 0.76);
      rMidCap.rotation.z = 0.24;
      rMidCap.userData.isLungShell = true;
      rightLungGroup.add(rMidCap);

      lungsGroup.add(rightLungGroup);

      // Left Lung (anatomical left = viewer right, +x): slightly narrower, cardiac notch, 2 lobes
      const leftLungGroup = new THREE.Group();
      leftLungGroup.name = 'lung-left';
      leftLungGroup.position.set(1.94, 0.04, 0);

      const lMain = buildLungShell(true, -2.1, 2.52, 1.44, 1.2);
      leftLungGroup.add(lMain);

      const lObliqueFissure = buildFissureCurve(
        [
          new THREE.Vector3(0.32, -1.62, 0.82),
          new THREE.Vector3(0.92, -0.82, 0.98),
          new THREE.Vector3(1.36, 0.08, 0.56),
          new THREE.Vector3(1.24, 1.0, -0.36),
          new THREE.Vector3(0.58, 1.68, -0.72),
        ],
        'left-oblique-fissure'
      );
      lObliqueFissure.position.set(-0.08, 0.02, 0.04);
      leftLungGroup.add(lObliqueFissure);

      addFissureGroove(
        leftLungGroup,
        [
          new THREE.Vector3(0.32, -1.62, 0.8),
          new THREE.Vector3(0.92, -0.82, 0.96),
          new THREE.Vector3(1.34, 0.08, 0.54),
          new THREE.Vector3(1.21, 1.0, -0.34),
          new THREE.Vector3(0.56, 1.66, -0.7),
        ],
        0.028,
        new THREE.Vector3(-0.08, 0.02, 0.02)
      );

      lungsGroup.add(leftLungGroup);
      group.add(lungsGroup);

      // --- CURVED MUSCULAR DIAPHRAGM DOME ---
      const diaphragmGroup = new THREE.Group();
      diaphragmGroup.name = 'diaphragm';
      diaphragmGroup.position.set(0, -1.92, -0.05);

      const domeGeo = new THREE.SphereGeometry(3.45, 36, 18, 0, Math.PI * 2, 0, Math.PI * 0.44);
      domeGeo.scale(1.02, 0.36, 0.48);
      const diaphragmMat = new THREE.MeshStandardMaterial({
        map: diaphragmMap,
        color: 0xc26765,
        roughness: 0.62,
        metalness: 0.0,
        side: THREE.DoubleSide,
      });
      const domeMesh = new THREE.Mesh(domeGeo, diaphragmMat);
      domeMesh.position.set(0, -0.52, 0);
      domeMesh.userData.sketchColor = 0xf43f5e;
      diaphragmGroup.add(domeMesh);

      // Central aponeurotic tendon patch on top center of diaphragm
      const tendonGeo = new THREE.CylinderGeometry(1.08, 1.18, 0.08, 22);
      tendonGeo.scale(1.15, 1, 0.65);
      const tendonMat = new THREE.MeshStandardMaterial({
        color: 0xe6d4cf,
        roughness: 0.52,
        metalness: 0.02,
      });
      const tendon = new THREE.Mesh(tendonGeo, tendonMat);
      tendon.position.set(0, 0.66, 0.08);
      tendon.userData.sketchColor = 0xe2e8f0;
      diaphragmGroup.add(tendon);

      group.add(diaphragmGroup);

      // --- MAGNIFIED ALVEOLAR SAC & CAPILLARY MESH CALLOUT ---
      const alveoliGroup = new THREE.Group();
      alveoliGroup.name = 'alveoli-cluster';
      alveoliGroup.position.set(0, -3.1, 0.92);

      // Delicate terminal bronchiole stem feeding alveolar grape cluster
      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.09, 0.65, 10),
        airwayMat
      );
      stem.position.set(0, 0.66, 0);
      alveoliGroup.add(stem);

      const alveolarSacMat = new THREE.MeshPhysicalMaterial({
        color: 0xf4b6b8,
        roughness: 0.36,
        metalness: 0.0,
        clearcoat: 0.35,
        clearcoatRoughness: 0.25,
      });

      const sacGeo = new THREE.SphereGeometry(0.24, 16, 14);
      const capGeo = new THREE.TorusGeometry(0.275, 0.022, 8, 22);
      for (let i = 0; i < 12; i++) {
        const phi = Math.acos(-1 + (2 * (i + 0.5)) / 12);
        const theta = Math.sqrt(12 * Math.PI) * phi;
        const r = 0.42;
        const ax = r * Math.cos(theta) * Math.sin(phi);
        const ay = r * Math.sin(theta) * Math.sin(phi);
        const az = r * Math.cos(phi);

        const sac = new THREE.Mesh(sacGeo, alveolarSacMat);
        sac.position.set(ax, ay, az);
        sac.userData.sketchColor = 0xfda4af;
        alveoliGroup.add(sac);

        // Wrapping oxygenated red / deoxygenated blue capillary loops
        if (i % 2 === 0) {
          const cap = new THREE.Mesh(
            capGeo,
            i % 4 === 0 ? pulmonaryVeinMat : pulmonaryArteryMat
          );
          cap.position.set(ax, ay, az);
          cap.rotation.set(phi * 1.1, theta * 0.8, 0.4);
          cap.userData.sketchColor = i % 4 === 0 ? 0xf43f5e : 0x3b82f6;
          alveoliGroup.add(cap);
        }
      }

      group.add(alveoliGroup);
      break;
    }

    case 'cell-organelles-3d': {
      // 4. BIOLOGY: 3D EUKARYOTIC CELL ARCHITECTURE
      const cellWallGeo = new THREE.SphereGeometry(3.6, 32, 32);
      const cellWallMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.25,
        wireframe: true,
      });
      group.add(new THREE.Mesh(cellWallGeo, cellWallMat));

      // Golden Central Nucleus & Nucleolus
      const nucleusMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.2, metalness: 0.1 });
      const nucleus = new THREE.Mesh(new THREE.SphereGeometry(1.3, 24, 24), nucleusMat);
      nucleus.position.set(0, 0, 0);
      group.add(nucleus);

      // Mitochondria (Capsules with red/orange cristae)
      const mitoMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3 });
      [
        [-1.8, 1.2, 0.5],
        [1.6, -1.4, -0.6],
        [-1.2, -1.5, 0.8],
      ].forEach(([mx, my, mz]) => {
        const mitoGeo = new THREE.CapsuleGeometry(0.4, 0.8, 8, 16);
        const mito = new THREE.Mesh(mitoGeo, mitoMat);
        mito.position.set(mx, my, mz);
        mito.rotation.set(Math.random(), Math.random(), Math.random());
        group.add(mito);
      });

      // Endoplasmic Reticulum folds
      const erGroup = new THREE.Group();
      erGroup.name = 'er-folds';
      for (let r = 0; r < 4; r++) {
        const torusGeo = new THREE.TorusGeometry(1.7 + r * 0.3, 0.12, 8, 24, Math.PI * 1.2);
        const torusMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.3 });
        const fold = new THREE.Mesh(torusGeo, torusMat);
        fold.rotation.x = Math.PI / 2 + r * 0.2;
        erGroup.add(fold);
      }
      group.add(erGroup);
      break;
    }

    case 'acid-base-ph-3d': {
      // 5. CHEMISTRY: 3D LAB FLASK & COLOR-SHIFTING PH INDICATOR
      // Magnetic Stirrer Base
      const baseGeo = new THREE.BoxGeometry(4.2, 0.6, 4.2);
      const baseMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 });
      const stirrerBase = new THREE.Mesh(baseGeo, baseMat);
      stirrerBase.position.set(0, -3.2, 0);
      group.add(stirrerBase);

      // Glass Erlenmeyer Flask
      const flaskGeo = new THREE.ConeGeometry(2.4, 3.6, 28, 1, true);
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.35,
        roughness: 0.1,
        transmission: 0.9,
      });
      const flask = new THREE.Mesh(flaskGeo, glassMat);
      flask.position.set(0, -1.0, 0);
      group.add(flask);

      // Cylindrical Flask Neck
      const neckGeo = new THREE.CylinderGeometry(0.65, 0.65, 1.4, 24, 1, true);
      const neck = new THREE.Mesh(neckGeo, glassMat);
      neck.position.set(0, 1.2, 0);
      group.add(neck);

      // Dynamic pH-morphing Liquid Mesh
      const liquidGeo = new THREE.ConeGeometry(2.2, 2.4, 24);
      const liquidMat = new THREE.MeshStandardMaterial({
        color: 0x10b981, // Starts neutral green
        roughness: 0.2,
        transparent: true,
        opacity: 0.85,
      });
      const liquid = new THREE.Mesh(liquidGeo, liquidMat);
      liquid.name = 'ph-liquid';
      liquid.position.set(0, -1.5, 0);
      group.add(liquid);

      // Rotating magnetic stir bar
      const stirBarGeo = new THREE.CapsuleGeometry(0.12, 0.8, 8, 16);
      const stirBarMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
      const stirBar = new THREE.Mesh(stirBarGeo, stirBarMat);
      stirBar.name = 'stir-bar';
      stirBar.position.set(0, -2.6, 0);
      stirBar.rotation.x = Math.PI / 2;
      group.add(stirBar);

      // Effervescent Reaction Bubbles
      const bubbleCount = 40;
      const bubbleGeo = new THREE.BufferGeometry();
      const bPos = new Float32Array(bubbleCount * 3);
      for (let i = 0; i < bubbleCount * 3; i += 3) {
        bPos[i] = (Math.random() - 0.5) * 2;
        bPos[i + 1] = Math.random() * 2 - 2.5;
        bPos[i + 2] = (Math.random() - 0.5) * 2;
      }
      bubbleGeo.setAttribute('position', new THREE.BufferAttribute(bPos, 3));
      const bubbleMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.16, transparent: true, opacity: 0.8 });
      const bubbles = new THREE.Points(bubbleGeo, bubbleMat);
      bubbles.name = 'reaction-bubbles';
      group.add(bubbles);
      break;
    }

    case 'states-of-matter-3d': {
      // 6. CHEMISTRY: 3D MOLECULAR THERMAL GAS CHAMBER
      const chamberGeo = new THREE.BoxGeometry(5.0, 5.0, 5.0);
      const chamberMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        wireframe: true,
        transparent: true,
        opacity: 0.4,
      });
      group.add(new THREE.Mesh(chamberGeo, chamberMat));

      // Bunsen Burner heating base
      const burnerGeo = new THREE.CylinderGeometry(0.8, 1.2, 1.0, 16);
      const burnerMat = new THREE.MeshStandardMaterial({ color: 0x334155 });
      const burner = new THREE.Mesh(burnerGeo, burnerMat);
      burner.position.set(0, -3.3, 0);
      group.add(burner);

      // Flame Cone
      const flameGeo = new THREE.ConeGeometry(0.4, 0.9, 16);
      const flameMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
      const flame = new THREE.Mesh(flameGeo, flameMat);
      flame.name = 'burner-flame';
      flame.position.set(0, -2.4, 0);
      group.add(flame);

      // 64 Molecular Spheres that transition Solid -> Liquid -> Gas
      const moleculesGroup = new THREE.Group();
      moleculesGroup.name = 'matter-molecules';
      const molMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.2 });

      for (let i = 0; i < 64; i++) {
        const molMesh = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 12), molMat);
        molMesh.name = `molecule-${i}`;
        moleculesGroup.add(molMesh);
      }
      group.add(moleculesGroup);
      break;
    }

    case 'electric-circuit-3d': {
      // 7. PHYSICS: 3D BREADBOARD CIRCUIT, BATTERY & BULB
      // Breadboard platform
      const boardGeo = new THREE.BoxGeometry(8, 0.4, 5);
      const boardMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 });
      const board = new THREE.Mesh(boardGeo, boardMat);
      board.position.set(0, -2.0, 0);
      group.add(board);

      // Battery Cell (D-cell)
      const battBodyGeo = new THREE.CylinderGeometry(0.7, 0.7, 2.2, 20);
      const battBodyMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.3 });
      const battery = new THREE.Mesh(battBodyGeo, battBodyMat);
      battery.position.set(-2.5, -1.0, 0);
      battery.rotation.z = Math.PI / 2;
      group.add(battery);

      // Knife Switch
      const switchBaseGeo = new THREE.BoxGeometry(1.2, 0.2, 0.8);
      const switchBase = new THREE.Mesh(switchBaseGeo, new THREE.MeshStandardMaterial({ color: 0x475569 }));
      switchBase.position.set(0, -1.7, -1.4);
      group.add(switchBase);

      const leverGeo = new THREE.CylinderGeometry(0.08, 0.08, 1.4, 12);
      const leverMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.6 });
      const lever = new THREE.Mesh(leverGeo, leverMat);
      lever.name = 'knife-lever';
      lever.position.set(0, -1.2, -1.4);
      lever.rotation.z = -0.4;
      group.add(lever);

      // Incandescent Lightbulb
      const socketGeo = new THREE.CylinderGeometry(0.6, 0.6, 0.6, 16);
      const socketMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.8 });
      const socket = new THREE.Mesh(socketGeo, socketMat);
      socket.position.set(2.5, -1.5, 0);
      group.add(socket);

      const bulbGeo = new THREE.SphereGeometry(0.9, 24, 24);
      const bulbMat = new THREE.MeshStandardMaterial({
        color: 0xfef08a,
        emissive: 0xfacc15,
        emissiveIntensity: 0.8,
        transparent: true,
        opacity: 0.9,
      });
      const bulb = new THREE.Mesh(bulbGeo, bulbMat);
      bulb.name = 'circuit-bulb';
      bulb.position.set(2.5, -0.4, 0);
      group.add(bulb);

      // Flowing electron spark particles
      const currentParticlesGeo = new THREE.BufferGeometry();
      const cpCount = 50;
      const cpPos = new Float32Array(cpCount * 3);
      currentParticlesGeo.setAttribute('position', new THREE.BufferAttribute(cpPos, 3));
      const currentParticles = new THREE.Points(
        currentParticlesGeo,
        new THREE.PointsMaterial({ color: 0x38bdf8, size: 0.18 })
      );
      currentParticles.name = 'current-particles';
      group.add(currentParticles);
      break;
    }

    case 'optics-refraction-3d': {
      // 8. PHYSICS: 3D OPTICS BENCH, LASER & PRISM REFRACTION
      const benchGeo = new THREE.BoxGeometry(10, 0.3, 3);
      const bench = new THREE.Mesh(benchGeo, new THREE.MeshStandardMaterial({ color: 0x0f172a }));
      bench.position.set(0, -2.0, 0);
      group.add(bench);

      // Laser Emitter Box
      const laserBox = new THREE.Mesh(
        new THREE.BoxGeometry(1.4, 0.8, 0.8),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5 })
      );
      laserBox.position.set(-4.0, -1.2, 0);
      group.add(laserBox);

      // Triangular Glass Prism
      const prismGeo = new THREE.CylinderGeometry(1.6, 1.6, 2.4, 3);
      const prismMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.45,
        transmission: 0.92,
        roughness: 0.05,
      });
      const prism = new THREE.Mesh(prismGeo, prismMat);
      prism.position.set(0, -0.8, 0);
      prism.rotation.y = 0.5;
      group.add(prism);

      // Biconvex Lens
      const lensGeo = new THREE.SphereGeometry(1.4, 24, 24);
      lensGeo.scale(0.3, 1.2, 1.2);
      const lens = new THREE.Mesh(lensGeo, prismMat);
      lens.position.set(3.2, -0.8, 0);
      group.add(lens);

      // Animated Laser Beams Group
      const laserRays = new THREE.Group();
      laserRays.name = 'laser-rays';
      group.add(laserRays);
      break;
    }

    case 'newtons-cradle-3d': {
      // 9. PHYSICS: 3D NEWTON'S CRADLE MOMENTUM CONSERVATION
      const woodBase = new THREE.Mesh(
        new THREE.BoxGeometry(7, 0.5, 4),
        new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.4 })
      );
      woodBase.position.set(0, -2.5, 0);
      group.add(woodBase);

      // Chrome Frame Arches
      const archMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.1 });
      [-1.4, 1.4].forEach((zOff) => {
        const frameArch = new THREE.Mesh(new THREE.TorusGeometry(3.0, 0.1, 8, 32, Math.PI), archMat);
        frameArch.position.set(0, 0.5, zOff);
        frameArch.rotation.z = Math.PI;
        group.add(frameArch);
      });

      // 5 Suspended Steel Pendulum Balls Group
      const cradleGroup = new THREE.Group();
      cradleGroup.name = 'cradle-balls';
      const steelMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.95, roughness: 0.08 });

      for (let i = 0; i < 5; i++) {
        const ballUnit = new THREE.Group();
        ballUnit.name = `cradle-ball-${i}`;
        ballUnit.position.set((i - 2) * 0.9, 0.5, 0);

        // String lines
        const lineGeo = new THREE.CylinderGeometry(0.015, 0.015, 2.6, 6);
        const lineMat = new THREE.MeshBasicMaterial({ color: 0x94a3b8 });
        const line1 = new THREE.Mesh(lineGeo, lineMat);
        line1.position.set(0, -1.3, -0.7);
        ballUnit.add(line1);

        const line2 = new THREE.Mesh(lineGeo, lineMat);
        line2.position.set(0, -1.3, 0.7);
        ballUnit.add(line2);

        // Polished steel sphere
        const ball = new THREE.Mesh(new THREE.SphereGeometry(0.44, 24, 24), steelMat);
        ball.position.set(0, -2.6, 0);
        ballUnit.add(ball);

        cradleGroup.add(ballUnit);
      }
      group.add(cradleGroup);
      break;
    }

    case 'chemical-ratios-3d': {
      // 10. MATHEMATICS: 3D CHEMICAL STOICHIOMETRY BALANCE SCALE
      const fulcrumBase = new THREE.Mesh(
        new THREE.ConeGeometry(1.0, 3.2, 20),
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6 })
      );
      fulcrumBase.position.set(0, -1.5, 0);
      group.add(fulcrumBase);

      // Rotating Balance Beam
      const beamGroup = new THREE.Group();
      beamGroup.name = 'balance-beam';
      const beamMesh = new THREE.Mesh(
        new THREE.BoxGeometry(6.4, 0.22, 0.4),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.7 })
      );
      beamGroup.add(beamMesh);

      // Left Pan: 2 H2 + 1 O2 Reactants
      const leftPan = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 0.8, 0.2, 20), new THREE.MeshStandardMaterial({ color: 0x94a3b8 }));
      leftPan.position.set(-2.8, -1.2, 0);
      beamGroup.add(leftPan);

      // Right Pan: 2 H2O Products
      const rightPan = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 0.8, 0.2, 20), new THREE.MeshStandardMaterial({ color: 0x94a3b8 }));
      rightPan.position.set(2.8, -1.2, 0);
      beamGroup.add(rightPan);

      group.add(beamGroup);

      // Graduated Cylinders on side
      const cylinderGeo = new THREE.CylinderGeometry(0.5, 0.5, 3.2, 20, 1, true);
      const cylMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 });
      const cylLeft = new THREE.Mesh(cylinderGeo, cylMat);
      cylLeft.position.set(-4.5, -0.6, 0);
      group.add(cylLeft);

      const cylRight = new THREE.Mesh(cylinderGeo, cylMat);
      cylRight.position.set(4.5, -0.6, 0);
      group.add(cylRight);
      break;
    }

    case 'motion-graphs-3d': {
      // 11. PHYSICS: 3D KINEMATICS ACCELERATION & TRAJECTORY RIBBON
      const trackGeo = new THREE.BoxGeometry(12.6, 0.3, 1.8);
      const track = new THREE.Mesh(trackGeo, new THREE.MeshStandardMaterial({ color: 0x1e293b }));
      track.position.set(0, -2.5, 0);
      group.add(track);

      // Subtle axis guides behind track
      const backAxisX = new THREE.Mesh(
        new THREE.BoxGeometry(12.2, 0.06, 0.06),
        new THREE.MeshBasicMaterial({ color: 0x64748b })
      );
      backAxisX.position.set(0, -2.2, -1.25);
      group.add(backAxisX);
      const backAxisY = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 5.2, 0.06),
        new THREE.MeshBasicMaterial({ color: 0x64748b })
      );
      backAxisY.position.set(-6, 0.4, -1.25);
      group.add(backAxisY);

      // Moving kinetic vehicle
      const carGroup = new THREE.Group();
      carGroup.name = 'kinetic-vehicle';
      const carBody = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.55, 0.9), new THREE.MeshStandardMaterial({ color: 0x3b82f6, metalness: 0.35, roughness: 0.35 }));
      carGroup.add(carBody);
      [-0.45, 0.45].forEach((wx) => {
        [-0.45, 0.45].forEach((wz) => {
          const wheel = new THREE.Mesh(
            new THREE.CylinderGeometry(0.2, 0.2, 0.16, 16),
            new THREE.MeshStandardMaterial({ color: 0x0f172a })
          );
          wheel.rotation.x = Math.PI / 2;
          wheel.position.set(wx, -0.26, wz);
          carGroup.add(wheel);
        });
      });
      group.add(carGroup);

      // Dynamic Distance-Time Curve Dots (updated in animation loop for a & v0)
      const curveDots = new THREE.Group();
      curveDots.name = 'motion-curve-dots';
      const dotGeo = new THREE.SphereGeometry(0.14, 12, 12);
      const dotMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x15803d, emissiveIntensity: 0.35 });
      for (let i = 0; i <= 24; i++) {
        curveDots.add(new THREE.Mesh(dotGeo, dotMat));
      }
      group.add(curveDots);

      // Live velocity arrow above vehicle
      const velArrow = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 0.55, 0), 1.5, 0xfbbf24, 0.35, 0.22);
      velArrow.name = 'velocity-arrow';
      carGroup.add(velArrow);
      break;
    }

    case 'dna-helix': {
      // 12. BIOLOGY: 3D DNA DOUBLE HELIX
      const turns = 3;
      const height = 9;
      const radius = 2.2;
      const rungs = 38;
      const baseColors = [0xef4444, 0x22c55e, 0x3b82f6, 0xeab308];
      const s1: THREE.Vector3[] = [];
      const s2: THREE.Vector3[] = [];

      for (let i = 0; i <= rungs; i++) {
        const t = (i / rungs) * Math.PI * 2 * turns;
        const y = (i / rungs) * height - height / 2;
        const p1 = new THREE.Vector3(Math.cos(t) * radius, y, Math.sin(t) * radius);
        const p2 = new THREE.Vector3(Math.cos(t + Math.PI) * radius, y, Math.sin(t + Math.PI) * radius);
        s1.push(p1);
        s2.push(p2);

        const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
        const r1Geo = new THREE.TubeGeometry(new THREE.LineCurve3(p1, mid), 4, 0.12, 8, false);
        group.add(new THREE.Mesh(r1Geo, new THREE.MeshStandardMaterial({ color: baseColors[i % 2 === 0 ? 0 : 2] })));

        const r2Geo = new THREE.TubeGeometry(new THREE.LineCurve3(mid, p2), 4, 0.12, 8, false);
        group.add(new THREE.Mesh(r2Geo, new THREE.MeshStandardMaterial({ color: baseColors[i % 2 === 0 ? 1 : 3] })));
      }
      group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(s1), 100, 0.18, 12, false), new THREE.MeshStandardMaterial({ color: 0x06b6d4 })));
      group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(s2), 100, 0.18, 12, false), new THREE.MeshStandardMaterial({ color: 0x06b6d4 })));
      break;
    }

    case 'bohr-atom': {
      // 13. CHEMISTRY: 3D BOHR ATOM
      const nGroup = new THREE.Group();
      nGroup.name = 'nucleus';
      for (let i = 0; i < 12; i++) {
        const sphere = new THREE.Mesh(
          new THREE.SphereGeometry(0.42, 16, 16),
          new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0xef4444 : 0x94a3b8 })
        );
        const phi = Math.acos(-1 + (2 * i) / 12);
        const theta = Math.sqrt(12 * Math.PI) * phi;
        sphere.position.set(0.6 * Math.cos(theta) * Math.sin(phi), 0.6 * Math.sin(theta) * Math.sin(phi), 0.6 * Math.cos(phi));
        nGroup.add(sphere);
      }
      group.add(nGroup);

      const orbitMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.4 });
      [3.2, 5.5].forEach((rad, idx) => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.04, 8, 80), orbitMat);
        ring.rotation.x = idx === 0 ? 0.6 : -0.5;
        group.add(ring);
      });

      const eGroup = new THREE.Group();
      eGroup.name = 'electrons';
      for (let i = 0; i < 6; i++) {
        const el = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 16), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7 }));
        el.name = `electron-${i}`;
        eGroup.add(el);
      }
      group.add(eGroup);
      break;
    }

    case 'water-molecule': {
      // 14. CHEMISTRY: 3D WATER MOLECULE
      const oxygen = new THREE.Mesh(new THREE.SphereGeometry(1.6, 32, 32), new THREE.MeshStandardMaterial({ color: 0xdc2626 }));
      oxygen.position.set(0, 0.5, 0);
      group.add(oxygen);

      const angleRad = (104.5 * Math.PI) / 180;
      const bondLen = 2.8;
      const h1Pos = new THREE.Vector3(bondLen * Math.sin(angleRad / 2), 0.5 - bondLen * Math.cos(angleRad / 2), 0);
      const h2Pos = new THREE.Vector3(-bondLen * Math.sin(angleRad / 2), 0.5 - bondLen * Math.cos(angleRad / 2), 0);

      const hMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9 });
      const h1 = new THREE.Mesh(new THREE.SphereGeometry(0.9, 24, 24), hMat);
      h1.position.copy(h1Pos);
      group.add(h1);

      const h2 = new THREE.Mesh(new THREE.SphereGeometry(0.9, 24, 24), hMat);
      h2.position.copy(h2Pos);
      group.add(h2);

      const bondMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8 });
      group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(oxygen.position, h1Pos), 8, 0.22, 16, false), bondMat));
      group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(oxygen.position, h2Pos), 8, 0.22, 16, false), bondMat));
      break;
    }

    case 'solar-system': {
      // 15. PHYSICS: 3D SOLAR SYSTEM
      const sun = new THREE.Mesh(
        new THREE.SphereGeometry(2.0, 32, 32),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 1.0 })
      );
      group.add(sun);

      const planetsGroup = new THREE.Group();
      planetsGroup.name = 'planets-group';
      [
        { name: 'mercury', dist: 3.4, radius: 0.35, color: 0x94a3b8 },
        { name: 'venus', dist: 4.8, radius: 0.55, color: 0xfbbf24 },
        { name: 'earth', dist: 6.6, radius: 0.6, color: 0x3b82f6 },
        { name: 'mars', dist: 8.5, radius: 0.45, color: 0xef4444 },
        { name: 'jupiter', dist: 11.2, radius: 1.1, color: 0xd97706 },
      ].forEach((p) => {
        const orbit = new THREE.Mesh(new THREE.RingGeometry(p.dist - 0.03, p.dist + 0.03, 64), new THREE.MeshBasicMaterial({ color: 0x334155, side: THREE.DoubleSide }));
        orbit.rotation.x = Math.PI / 2;
        group.add(orbit);

        const pm = new THREE.Mesh(new THREE.SphereGeometry(p.radius, 20, 20), new THREE.MeshStandardMaterial({ color: p.color }));
        pm.name = `planet-${p.name}`;
        planetsGroup.add(pm);
      });
      group.add(planetsGroup);
      break;
    }

    case 'em-wave': {
      // 16. PHYSICS: 3D EM WAVE
      const emWaveGroup = new THREE.Group();
      emWaveGroup.name = 'em-wave-group';
      group.add(emWaveGroup);
      break;
    }

    case 'platonic-solids': {
      // 17. MATHEMATICS: 3D PLATONIC SOLIDS (all 5 regular polyhedra with crisp edges)
      const polyGroup = new THREE.Group();
      polyGroup.name = 'polyhedra-group';

      const specs: { name: string; geo: THREE.BufferGeometry; color: number; pos: [number, number, number] }[] = [
        { name: 'solid-1', geo: new THREE.TetrahedronGeometry(1.55), color: 0xf43f5e, pos: [-5.6, 0, 0] },
        { name: 'solid-2', geo: new THREE.BoxGeometry(2.1, 2.1, 2.1), color: 0x06b6d4, pos: [-2.8, 0, 0] },
        { name: 'solid-3', geo: new THREE.OctahedronGeometry(1.65), color: 0x10b981, pos: [0, 0, 0] },
        { name: 'solid-4', geo: new THREE.DodecahedronGeometry(1.55), color: 0xf59e0b, pos: [2.8, 0, 0] },
        { name: 'solid-5', geo: new THREE.IcosahedronGeometry(1.6), color: 0x8b5cf6, pos: [5.6, 0, 0] },
      ];

      specs.forEach((s) => {
        const holder = new THREE.Group();
        holder.name = s.name;
        holder.position.set(...s.pos);

        const mesh = new THREE.Mesh(
          s.geo,
          new THREE.MeshStandardMaterial({ color: s.color, roughness: 0.35, metalness: 0.2, transparent: true, opacity: 0.9 })
        );
        holder.add(mesh);

        const edges = new THREE.LineSegments(
          new THREE.EdgesGeometry(s.geo),
          new THREE.LineBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.9 })
        );
        edges.name = 'edge-lines';
        holder.add(edges);

        polyGroup.add(holder);
      });

      group.add(polyGroup);
      break;
    }

    case 'vector-plane': {
      // 18. MATHEMATICS: 3D CARTESIAN COORDINATE PLANE & LIVE VECTOR RESULTANT
      const grid = new THREE.GridHelper(16, 16, 0x475569, 0x1e293b);
      grid.rotation.x = Math.PI / 2;
      group.add(grid);

      // Clean X (blue) and Y (amber) axis bars
      const xAxis = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.05, 16, 10),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
      );
      xAxis.rotation.z = Math.PI / 2;
      group.add(xAxis);

      const yAxis = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.05, 16, 10),
        new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
      );
      group.add(yAxis);

      // Origin sphere
      group.add(new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 16), new THREE.MeshStandardMaterial({ color: 0xf8fafc })));

      // Dynamic Vector Group (rebuilt only when Ax/Ay changes)
      const vecGroup = new THREE.Group();
      vecGroup.name = 'live-vectors';
      vecGroup.userData = { lastAx: NaN, lastAy: NaN, lastToggle: null };
      group.add(vecGroup);
      break;
    }

    case 'energy-pyramid-3d': {
      // 19. BIOLOGY: 3D ECOSYSTEM TROPHIC ENERGY PYRAMID
      const tierGroup = new THREE.Group();
      tierGroup.name = 'energy-pyramid-tiers';

      const tiers = [
        { name: 'tier-0', top: 3.1, bot: 4.1, y: -2.4, color: 0x10b981 }, // Producers (100%)
        { name: 'tier-1', top: 2.25, bot: 3.02, y: -0.95, color: 0x14b8a6 }, // Primary Consumers
        { name: 'tier-2', top: 1.45, bot: 2.18, y: 0.5, color: 0x0ea5e9 }, // Secondary Consumers
        { name: 'tier-3', top: 0.25, bot: 1.38, y: 1.95, color: 0xf59e0b }, // Apex Predators
      ];

      tiers.forEach((tier) => {
        const geo = new THREE.CylinderGeometry(tier.top, tier.bot, 1.25, 4);
        geo.rotateY(Math.PI / 4);
        const mesh = new THREE.Mesh(
          geo,
          new THREE.MeshStandardMaterial({ color: tier.color, roughness: 0.35, metalness: 0.12, transparent: true, opacity: 0.9 })
        );
        mesh.position.y = tier.y;
        mesh.name = tier.name;
        tierGroup.add(mesh);

        const edge = new THREE.LineSegments(
          new THREE.EdgesGeometry(geo),
          new THREE.LineBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.5 })
        );
        edge.position.y = tier.y;
        tierGroup.add(edge);
      });
      group.add(tierGroup);

      // Heat-loss escaping rings around upper tiers
      const heatGroup = new THREE.Group();
      heatGroup.name = 'heat-loss-rings';
      [-0.95, 0.5, 1.95].forEach((y, i) => {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(3.4 - i * 0.85, 0.045, 8, 48),
          new THREE.MeshBasicMaterial({ color: 0xfb7185, transparent: true, opacity: 0.75 })
        );
        ring.rotation.x = Math.PI / 2;
        ring.position.y = y;
        heatGroup.add(ring);
      });
      group.add(heatGroup);
      break;
    }

    case 'inclined-plane-3d': {
      // 20. PHYSICS: 3D INCLINED PLANE & MECHANICAL ADVANTAGE RAMP
      const floor = new THREE.Mesh(
        new THREE.BoxGeometry(14, 0.25, 4.4),
        new THREE.MeshStandardMaterial({ color: 0x1e293b })
      );
      floor.position.set(0, -2.15, 0);
      group.add(floor);

      const rampHolder = new THREE.Group();
      rampHolder.name = 'inclined-ramp-holder';
      rampHolder.userData = { lastLen: NaN };
      group.add(rampHolder);

      const cargo = new THREE.Mesh(
        new THREE.BoxGeometry(1.3, 1.0, 1.3),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.2 })
      );
      cargo.name = 'ramp-cargo';
      group.add(cargo);

      const pullArrow = new THREE.ArrowHelper(new THREE.Vector3(1, 0.3, 0).normalize(), new THREE.Vector3(0, 0, 0), 2.2, 0x34d399, 0.45, 0.28);
      pullArrow.name = 'effort-arrow';
      group.add(pullArrow);
      break;
    }
  }

  if (renderMode === 'sketch') {
    if (modelType === 'respiratory-lungs-3d') {
      // Clean medical blueprint sketch: translucent silhouette shells + crisp anatomical fissure,
      // cartilage, bronchus, diaphragm, and contour lines instead of harsh dense wireframe noise.
      const contourAdds: Array<{ parent: THREE.Object3D; lines: THREE.LineSegments }> = [];
      group.traverse((obj) => {
        if ((obj as any).isLine) {
          const line = obj as THREE.Line;
          line.material = new THREE.LineBasicMaterial({
            color: 0xf43f5e,
            transparent: true,
            opacity: 0.95,
          });
          return;
        }
        if ((obj as any).isMesh) {
          const mesh = obj as THREE.Mesh;
          if (mesh.userData.isLungShell) {
            mesh.material = new THREE.MeshBasicMaterial({
              color: 0x0ea5e9,
              transparent: true,
              opacity: 0.14,
              depthWrite: false,
            });
            const edges = new THREE.LineSegments(
              new THREE.EdgesGeometry(mesh.geometry, 18),
              new THREE.LineBasicMaterial({
                color: 0x38bdf8,
                transparent: true,
                opacity: 0.52,
              })
            );
            edges.position.copy(mesh.position);
            edges.rotation.copy(mesh.rotation);
            edges.scale.copy(mesh.scale);
            if (mesh.parent) contourAdds.push({ parent: mesh.parent, lines: edges });
          } else if (mesh.userData.isFissureGroove) {
            mesh.visible = false;
          } else {
            const origColor =
              mesh.userData.sketchColor ??
              (mesh.material as any)?.color?.getHex?.() ??
              0x38bdf8;
            mesh.material = new THREE.MeshBasicMaterial({
              color: origColor,
              wireframe: true,
              transparent: true,
              opacity: 0.72,
            });
          }
        }
      });
      contourAdds.forEach(({ parent, lines }) => parent.add(lines));
    } else {
      group.traverse((obj) => {
        if ((obj as any).isMesh) {
          const mesh = obj as THREE.Mesh;
          const origColor = (mesh.material as any)?.color?.getHex?.() || 0x00f5ff;
          const wireColor =
            origColor === 0xef4444 || origColor === 0x991b1b || origColor === 0xb91c1c
              ? 0xf43f5e
              : origColor === 0xfbbf24 || origColor === 0xeab308
              ? 0xfbbf24
              : 0x38bdf8;

          mesh.material = new THREE.MeshBasicMaterial({
            color: wireColor,
            wireframe: true,
            transparent: true,
            opacity: 0.85,
          });
        }
      });
    }

    // Technical 3D coordinate axes and blueprint ring
    const axes = new THREE.AxesHelper(4.5);
    group.add(axes);

    const ringGeo = new THREE.RingGeometry(3.6, 3.7, 48);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x0284c7,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.5,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -3.5;
    group.add(ring);
  }

  return group;
}

// ==========================================
// ANIMATION TICK LOOP FOR ALL 3D MODELS
// ==========================================

function updateModelAnimations(
  group: THREE.Group,
  modelType: Model3DType,
  t: number,
  sliderValue?: number,
  secondarySliderValue?: number,
  toggleState?: boolean,
  renderMode?: 'shaded' | 'sketch'
) {
  switch (modelType) {
    case 'heart-3d': {
      const bpm = sliderValue ?? 75;
      const speed = (bpm / 60) * 2.2;
      const beatPhase = (t * speed) % (Math.PI * 2);
      const pulse = 1 + 0.12 * Math.sin(beatPhase * 2) * Math.exp(-beatPhase * 0.3);
      group.scale.set(pulse, pulse, pulse);
      const particles = group.getObjectByName('blood-particles') as THREE.Points;
      if (particles) {
        particles.visible = toggleState ?? true;
        particles.rotation.y = t * 0.4 * (speed / 2.2);
      }
      break;
    }

    case 'chloroplast-3d': {
      group.rotation.y = t * 0.25;
      const photons = group.getObjectByName('photon-beams') as THREE.Points;
      if (photons) {
        const intensity = sliderValue !== undefined ? sliderValue / 100 : 0.8;
        photons.visible = intensity > 0.05;
        (photons.material as THREE.PointsMaterial).opacity = Math.min(1, intensity);
        photons.position.y = -((t * (1 + intensity * 2)) % 3);
      }
      break;
    }

    case 'respiratory-lungs-3d': {
      const bpm = sliderValue ?? 16;
      const tidalMl = secondarySliderValue ?? 500;
      const breatheSpeed = (bpm / 16) * 1.65;
      // Normalize tidal volume (200-1200 mL) into gentle anatomical expansion amplitude
      const volFactor = THREE.MathUtils.clamp((tidalMl - 200) / 1000, 0.25, 1.0);
      const isActive = toggleState ?? true;
      const baseAmp = isActive ? 0.045 + volFactor * 0.065 : 0.025;
      // Smooth physiological breath cycle (slightly gentler exhale curve)
      const rawPhase = (Math.sin(t * breatheSpeed) + 1) * 0.5;
      const inhale = Math.pow(rawPhase, 0.9);

      const lungs = group.getObjectByName('lung-lobes');
      if (lungs) {
        const sx = 1 + baseAmp * inhale;
        const sy = 1 + baseAmp * 0.72 * inhale;
        const sz = 1 + baseAmp * 0.92 * inhale;
        lungs.scale.set(sx, sy, sz);
        lungs.position.y = -0.14 * baseAmp * 8 * inhale;
      }

      // Diaphragm contracts (flattens & drops down) on inhalation, arches upward on exhalation
      const diaphragm = group.getObjectByName('diaphragm');
      if (diaphragm) {
        diaphragm.position.y = -1.92 - inhale * (0.28 + volFactor * 0.14);
        diaphragm.scale.set(1 + baseAmp * 0.35 * inhale, 1 - inhale * 0.28, 1 + baseAmp * 0.25 * inhale);
      }

      const alv = group.getObjectByName('alveoli-cluster');
      if (alv) {
        alv.rotation.y = t * 0.38;
        const aScale = 1 + baseAmp * 0.9 * inhale;
        alv.scale.set(aScale, aScale, aScale);
      }
      break;
    }

    case 'cell-organelles-3d': {
      const zoom = sliderValue !== undefined ? 0.7 + (sliderValue / 1000) * 0.6 : 1.0;
      group.scale.set(zoom, zoom, zoom);
      group.rotation.y = t * 0.2;
      break;
    }

    case 'acid-base-ph-3d': {
      const liquid = group.getObjectByName('ph-liquid') as THREE.Mesh;
      if (liquid && liquid.material) {
        const col = new THREE.Color();
        if (sliderValue !== undefined) {
          const hue = (sliderValue / 14) * 0.8;
          col.setHSL(hue, 0.9, 0.45);
        } else {
          const cycle = (t * 0.1) % 1;
          col.setHSL(cycle * 0.85, 0.9, 0.45);
        }
        if (renderMode === 'sketch') {
          (liquid.material as THREE.MeshBasicMaterial).color = col;
        } else {
          (liquid.material as THREE.MeshStandardMaterial).color = col;
        }
      }
      const stir = group.getObjectByName('stir-bar');
      const isStirring = toggleState ?? true;
      if (stir && isStirring) stir.rotation.z = t * 15;
      const bubbles = group.getObjectByName('reaction-bubbles') as THREE.Points;
      if (bubbles) {
        bubbles.visible = isStirring;
        bubbles.position.y = (t * 0.8) % 2;
      }
      break;
    }

    case 'states-of-matter-3d': {
      const molecules = group.getObjectByName('matter-molecules') as THREE.Group;
      if (molecules) {
        const temp = sliderValue !== undefined ? sliderValue : (t % 30) * 6 - 50;
        const isSolid = temp <= 0;
        const isLiquid = temp > 0 && temp <= 100;
        molecules.children.forEach((mesh, idx) => {
          if (isSolid) {
            const ix = (idx % 4) - 1.5;
            const iy = (Math.floor(idx / 4) % 4) - 1.5;
            const iz = Math.floor(idx / 16) - 1.5;
            mesh.position.set(ix * 0.9 + Math.sin(t * 20 + idx) * 0.03, iy * 0.9 - 1.0, iz * 0.9);
          } else if (isLiquid) {
            const angle = t * 1.5 + idx * 0.3;
            mesh.position.set(
              Math.sin(angle) * 1.8,
              -2.0 + (idx % 8) * 0.3 + Math.sin(t * 3 + idx) * 0.1,
              Math.cos(angle) * 1.8
            );
          } else {
            const speed = 2.8 + (temp - 100) * 0.03;
            mesh.position.set(
              Math.sin(t * speed + idx * 1.1) * 2.3,
              Math.cos(t * speed * 1.2 + idx * 1.7) * 2.3,
              Math.sin(t * speed * 0.9 + idx * 2.3) * 2.3
            );
          }
        });
      }
      break;
    }

    case 'electric-circuit-3d': {
      const lever = group.getObjectByName('knife-lever');
      const bulb = group.getObjectByName('circuit-bulb') as THREE.Mesh;
      const current = group.getObjectByName('current-particles') as THREE.Points;
      const isSwitchClosed = toggleState ?? true;
      const voltage = sliderValue ?? 6;

      if (lever) {
        lever.rotation.z = isSwitchClosed ? -0.05 : -0.7;
      }
      if (bulb && bulb.material) {
        const glow = isSwitchClosed ? (voltage / 12) * (1.0 + 0.15 * Math.sin(t * 10)) : 0;
        if (renderMode === 'shaded') {
          (bulb.material as THREE.MeshStandardMaterial).emissiveIntensity = glow;
        }
      }
      if (current) {
        current.visible = isSwitchClosed;
        if (isSwitchClosed) {
          const speedFactor = voltage / 6;
          const pos = current.geometry.attributes.position;
          for (let i = 0; i < pos.count; i++) {
            const prog = ((t * 2 * speedFactor + (i / pos.count) * 20) % 20) / 20;
            const angle = prog * Math.PI * 2;
            pos.setXYZ(i, 3.5 * Math.cos(angle), -1.8, 2.0 * Math.sin(angle));
          }
          pos.needsUpdate = true;
        }
      }
      break;
    }

    case 'optics-refraction-3d': {
      const laserRays = group.getObjectByName('laser-rays') as THREE.Group;
      if (laserRays) {
        while (laserRays.children.length > 0) {
          const c = laserRays.children[0];
          laserRays.remove(c);
          if ((c as any).geometry) (c as any).geometry.dispose();
          if ((c as any).material) (c as any).material.dispose();
        }

        const incidentDeg = sliderValue ?? 45;
        const theta1 = (incidentDeg * Math.PI) / 180;
        const n1 = 1.0;
        const n2 = 1.5;
        const sinTheta2 = (n1 / n2) * Math.sin(theta1);
        const theta2 = Math.asin(Math.min(0.99, sinTheta2));

        // Incoming Beam
        const rayIn = new THREE.Mesh(
          new THREE.CylinderGeometry(0.04, 0.04, 4.0, 8),
          new THREE.MeshBasicMaterial({ color: 0x22c55e })
        );
        rayIn.position.set(-2.0 * Math.cos(theta1), -0.8 + 2.0 * Math.sin(theta1), 0);
        rayIn.rotation.z = Math.PI / 2 - theta1;
        laserRays.add(rayIn);

        // Dispersed Refracted Beams (Red, Green, Violet)
        [
          { color: 0xef4444, offset: -0.05 },
          { color: 0x22c55e, offset: 0.0 },
          { color: 0x8b5cf6, offset: 0.05 },
        ].forEach((b) => {
          const rayOut = new THREE.Mesh(
            new THREE.CylinderGeometry(0.03, 0.03, 3.5, 8),
            new THREE.MeshBasicMaterial({ color: b.color })
          );
          const refAngle = theta2 + b.offset;
          rayOut.position.set(1.6, -0.8 - refAngle * 2, 0);
          rayOut.rotation.z = Math.PI / 2 - refAngle;
          laserRays.add(rayOut);
        });
      }
      break;
    }

    case 'newtons-cradle-3d': {
      const cradle = group.getObjectByName('cradle-balls');
      if (cradle) {
        const cycle = Math.sin(t * 3.5);
        const ballsCount = Math.min(3, Math.max(1, sliderValue ?? 1));
        for (let i = 0; i < 5; i++) {
          const ball = cradle.getObjectByName(`cradle-ball-${i}`);
          if (!ball) continue;
          if (cycle < 0 && i < ballsCount) {
            ball.rotation.z = cycle * 0.45;
          } else if (cycle >= 0 && i >= 5 - ballsCount) {
            ball.rotation.z = cycle * 0.45;
          } else {
            ball.rotation.z = 0;
          }
        }
      }
      break;
    }

    case 'chemical-ratios-3d': {
      const beam = group.getObjectByName('balance-beam');
      if (beam) {
        const h2 = sliderValue ?? 4;
        const o2 = secondarySliderValue ?? 2;
        const balanceDiff = (h2 - 2 * o2) * 0.08;
        const targetRot = Math.max(-0.35, Math.min(0.35, -balanceDiff));
        beam.rotation.z = targetRot + Math.sin(t * 1.5) * 0.015;
      }
      break;
    }

    case 'motion-graphs-3d': {
      const accel = sliderValue ?? 1.5;
      const v0 = secondarySliderValue ?? 0;
      const totalDuration = 3.0;
      const maxDist = Math.max(1, v0 * totalDuration + 0.5 * accel * totalDuration * totalDuration);
      const simT = (t * 0.9) % totalDuration;
      const dist = v0 * simT + 0.5 * accel * simT * simT;
      const normX = Math.min(1, dist / Math.max(12, maxDist));

      const car = group.getObjectByName('kinetic-vehicle');
      if (car) {
        car.position.set(-5.8 + normX * 11.6, -2.02, 0);
        const velArrow = car.getObjectByName('velocity-arrow') as THREE.ArrowHelper | undefined;
        if (velArrow) {
          velArrow.visible = toggleState ?? true;
          const speedNow = v0 + accel * simT;
          velArrow.setLength(Math.max(0.4, Math.min(3.0, 0.4 + speedNow * 0.22)), 0.35, 0.22);
        }
      }

      const dots = group.getObjectByName('motion-curve-dots');
      if (dots) {
        const yMax = Math.max(8, maxDist);
        dots.children.forEach((dot, idx) => {
          const u = idx / (dots.children.length - 1);
          const tt = u * totalDuration;
          const s = v0 * tt + 0.5 * accel * tt * tt;
          dot.position.set(-5.8 + u * 11.6, -2.15 + (s / yMax) * 4.8, -1.25);
        });
      }
      break;
    }

    case 'dna-helix': {
      group.rotation.y = t * 0.6;
      break;
    }

    case 'bohr-atom': {
      const nucleus = group.getObjectByName('nucleus');
      if (nucleus) {
        nucleus.rotation.y = t * 0.5;
        nucleus.rotation.x = t * 0.3;
      }
      const electrons = group.getObjectByName('electrons');
      if (electrons) {
        electrons.children.forEach((el, idx) => {
          const spd = t * (idx < 2 ? 4.5 : 3.0);
          const rad = idx < 2 ? 3.2 : 5.5;
          el.position.set(rad * Math.cos(spd + idx), rad * Math.sin(spd + idx) * 0.5, rad * Math.sin(spd + idx));
        });
      }
      break;
    }

    case 'water-molecule': {
      group.position.y = Math.sin(t * 5.0) * 0.05;
      group.rotation.y = t * 0.4;
      break;
    }

    case 'solar-system': {
      const pg = group.getObjectByName('planets-group');
      if (pg) {
        const spds = [4.1, 2.8, 2.0, 1.4, 0.8];
        const dists = [3.4, 4.8, 6.6, 8.5, 11.2];
        pg.children.forEach((mesh, idx) => {
          const ang = t * spds[idx] * 0.4;
          mesh.position.set(dists[idx] * Math.cos(ang), 0, dists[idx] * Math.sin(ang));
        });
      }
      break;
    }

    case 'em-wave': {
      const waveGroup = group.getObjectByName('em-wave-group');
      if (waveGroup) {
        while (waveGroup.children.length > 0) {
          const c = waveGroup.children[0];
          waveGroup.remove(c);
          if ((c as any).geometry) (c as any).geometry.dispose();
          if ((c as any).material) (c as any).material.dispose();
        }
        for (let i = 0; i < 30; i++) {
          const x = (i / 30) * 16 - 8;
          const val = 2.2 * Math.sin((x / 5.5) * Math.PI * 2 - t * 3.5);
          if (Math.abs(val) > 0.2) {
            waveGroup.add(new THREE.ArrowHelper(new THREE.Vector3(0, Math.sign(val), 0), new THREE.Vector3(x, 0, 0), Math.abs(val), 0xef4444, 0.3, 0.15));
            waveGroup.add(new THREE.ArrowHelper(new THREE.Vector3(0, 0, Math.sign(val)), new THREE.Vector3(x, 0, 0), Math.abs(val), 0x38bdf8, 0.3, 0.15));
          }
        }
      }
      break;
    }

    case 'platonic-solids': {
      const poly = group.getObjectByName('polyhedra-group');
      if (poly) {
        const hasSelection = typeof sliderValue === 'number' && sliderValue >= 1 && sliderValue <= 5;
        const selectedIdx = hasSelection ? Math.round(sliderValue) - 1 : -1;
        const showEdges = toggleState ?? true;

        poly.children.forEach((holder, idx) => {
          const isFocused = selectedIdx === idx;
          if (!hasSelection) {
            holder.position.set((idx - 2) * 2.8, 0, 0);
            holder.scale.setScalar(0.95);
          } else if (isFocused) {
            holder.position.set(0, 0.4, 0.8);
            holder.scale.setScalar(1.85);
          } else {
            const othersOffset = idx < selectedIdx ? idx - selectedIdx : idx - selectedIdx;
            holder.position.set(othersOffset * 2.9, -2.4, -2.2);
            holder.scale.setScalar(0.52);
          }
          holder.rotation.x = t * (isFocused ? 0.55 : 0.3 + idx * 0.06);
          holder.rotation.y = t * (isFocused ? 0.85 : 0.45 + idx * 0.08);
          const edges = holder.getObjectByName('edge-lines');
          if (edges) edges.visible = showEdges;
        });
      }
      break;
    }

    case 'vector-plane': {
      const vecGroup = group.getObjectByName('live-vectors');
      if (vecGroup) {
        const ax = sliderValue ?? 4;
        const ay = secondarySliderValue ?? 3;
        const showResultant = toggleState ?? true;
        if (
          vecGroup.userData.lastAx !== ax ||
          vecGroup.userData.lastAy !== ay ||
          vecGroup.userData.lastToggle !== showResultant
        ) {
          vecGroup.userData.lastAx = ax;
          vecGroup.userData.lastAy = ay;
          vecGroup.userData.lastToggle = showResultant;
          while (vecGroup.children.length > 0) {
            const c = vecGroup.children[0];
            vecGroup.remove(c);
          }
          const scale = 0.85;
          const vx = ax * scale;
          const vy = ay * scale;
          if (Math.abs(ax) > 0) {
            vecGroup.add(
              new THREE.ArrowHelper(
                new THREE.Vector3(Math.sign(ax), 0, 0),
                new THREE.Vector3(0, 0, 0.12),
                Math.abs(vx),
                0x38bdf8,
                Math.min(0.55, Math.abs(vx) * 0.4),
                0.26
              )
            );
          }
          if (Math.abs(ay) > 0) {
            vecGroup.add(
              new THREE.ArrowHelper(
                new THREE.Vector3(0, Math.sign(ay), 0),
                new THREE.Vector3(vx, 0, 0.12),
                Math.abs(vy),
                0xfbbf24,
                Math.min(0.55, Math.abs(vy) * 0.4),
                0.26
              )
            );
          }
          if (showResultant && (Math.abs(ax) > 0 || Math.abs(ay) > 0)) {
            const res = new THREE.Vector3(vx, vy, 0);
            vecGroup.add(
              new THREE.ArrowHelper(
                res.clone().normalize(),
                new THREE.Vector3(0, 0, 0.22),
                res.length(),
                0x22c55e,
                Math.min(0.7, res.length() * 0.3),
                0.34
              )
            );
          }
        }
      }
      break;
    }

    case 'energy-pyramid-3d': {
      const tiers = group.getObjectByName('energy-pyramid-tiers');
      if (tiers) {
        tiers.rotation.y = t * 0.35;
        const eff = Math.max(5, Math.min(25, secondarySliderValue ?? 10)) / 10; // 0.5x to 2.5x
        ['tier-1', 'tier-2', 'tier-3'].forEach((name, i) => {
          const mesh = tiers.getObjectByName(name);
          if (mesh) {
            const s = Math.max(0.65, Math.min(1.25, 0.9 + (eff - 1) * (0.14 + i * 0.05)));
            mesh.scale.set(s, 1, s);
          }
        });
      }
      const heatGroup = group.getObjectByName('heat-loss-rings');
      if (heatGroup) {
        heatGroup.visible = toggleState ?? true;
        heatGroup.children.forEach((ring, i) => {
          const pulse = 1 + ((t * 0.65 + i * 0.3) % 1) * 0.22;
          ring.scale.set(pulse, pulse, 1);
        });
      }
      break;
    }

    case 'inclined-plane-3d': {
      const rampLen = Math.max(2, Math.min(12, sliderValue ?? 6));
      const height = 2.6;
      const drawLen = 3.6 + (rampLen / 12) * 6.4;
      const slopeAngle = Math.atan2(height, drawLen);

      const rampHolder = group.getObjectByName('inclined-ramp-holder');
      if (rampHolder && rampHolder.userData.lastLen !== rampLen) {
        rampHolder.userData.lastLen = rampLen;
        while (rampHolder.children.length > 0) {
          const c = rampHolder.children[0];
          rampHolder.remove(c);
          if ((c as any).geometry) (c as any).geometry.dispose();
          if ((c as any).material) (c as any).material.dispose();
        }
        const shape = new THREE.Shape();
        shape.moveTo(-drawLen / 2, -2.02);
        shape.lineTo(drawLen / 2, -2.02);
        shape.lineTo(drawLen / 2, -2.02 + height);
        shape.closePath();

        const extGeo = new THREE.ExtrudeGeometry(shape, { depth: 2.2, bevelEnabled: false });
        extGeo.translate(0, 0, -1.1);
        const rampMesh = new THREE.Mesh(
          extGeo,
          new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.5, metalness: 0.15 })
        );
        rampHolder.add(rampMesh);
      }

      const cargo = group.getObjectByName('ramp-cargo');
      const pullArrow = group.getObjectByName('effort-arrow') as THREE.ArrowHelper | undefined;
      if (cargo) {
        const slideSpeed = (toggleState ?? false) ? 0.32 : 0.48;
        const progress = 0.22 + 0.56 * (0.5 + 0.5 * Math.sin(t * slideSpeed * 2.2));
        const bx = -drawLen / 2 + drawLen * progress;
        const by = -2.02 + height * progress;
        const normalX = -Math.sin(slopeAngle) * 0.5;
        const normalY = Math.cos(slopeAngle) * 0.5;
        cargo.position.set(bx + normalX, by + normalY, 0);
        cargo.rotation.z = slopeAngle;

        if (pullArrow) {
          pullArrow.position.set(bx + normalX, by + normalY, 0.72);
          pullArrow.setDirection(new THREE.Vector3(Math.cos(slopeAngle), Math.sin(slopeAngle), 0).normalize());
          const load = secondarySliderValue ?? 300;
          const ima = rampLen / 2;
          const effortNorm = Math.max(0.8, Math.min(2.8, (load / ima) / 80));
          pullArrow.setLength(effortNorm, 0.4, 0.24);
        }
      }
      break;
    }
  }
}

function createLungPleuralTextures(): {
  colorMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  // Base healthy coral-pink lung parenchyma gradient
  const grad = cCtx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, '#e39a97');
  grad.addColorStop(0.5, '#d67e7c');
  grad.addColorStop(1, '#c46c6d');
  cCtx.fillStyle = grad;
  cCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  rCtx.fillStyle = '#868686'; // ~0.52 base roughness
  rCtx.fillRect(0, 0, size, size);

  // Deterministic pseudo-random helper so lobes match cleanly across renders
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Organic soft mottling patches
  for (let i = 0; i < 140; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const rad = 12 + rand() * 34;
    const light = rand() > 0.45;
    const mGrad = cCtx.createRadialGradient(x, y, 2, x, y, rad);
    mGrad.addColorStop(0, light ? 'rgba(246, 185, 180, 0.24)' : 'rgba(155, 74, 80, 0.22)');
    mGrad.addColorStop(1, 'rgba(214, 126, 124, 0)');
    cCtx.fillStyle = mGrad;
    cCtx.beginPath();
    cCtx.arc(x, y, rad, 0, Math.PI * 2);
    cCtx.fill();

    // Gentle cushion bump
    const bGrad = bCtx.createRadialGradient(x, y, 1, x, y, rad * 0.8);
    bGrad.addColorStop(0, light ? 'rgba(220,220,220,0.38)' : 'rgba(85,85,85,0.28)');
    bGrad.addColorStop(1, 'rgba(128,128,128,0)');
    bCtx.fillStyle = bGrad;
    bCtx.beginPath();
    bCtx.arc(x, y, rad * 0.8, 0, Math.PI * 2);
    bCtx.fill();
  }

  // Secondary pulmonary lobule network (subtle polygonal veins characteristic of real lungs)
  const step = 36;
  cCtx.lineWidth = 1.4;
  bCtx.lineWidth = 2.0;
  rCtx.lineWidth = 2.2;
  for (let gy = -step; gy < size + step; gy += step) {
    for (let gx = -step; gx < size + step; gx += step) {
      const cx = gx + (rand() - 0.5) * 14;
      const cy = gy + (rand() - 0.5) * 14;
      const sides = 5 + Math.floor(rand() * 2);
      const rad = 14 + rand() * 8;

      cCtx.strokeStyle = 'rgba(130, 56, 66, 0.28)';
      bCtx.strokeStyle = 'rgba(40, 40, 40, 0.52)';
      rCtx.strokeStyle = 'rgba(175, 175, 175, 0.45)';

      [cCtx, bCtx, rCtx].forEach((ctx) => {
        ctx.beginPath();
        for (let s = 0; s <= sides; s++) {
          const ang = (s / sides) * Math.PI * 2 + (rand() - 0.5) * 0.16;
          const px = cx + Math.cos(ang) * rad;
          const py = cy + Math.sin(ang) * rad;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
      });
    }
  }

  // Delicate subpleural capillary branching streaks
  for (let i = 0; i < 42; i++) {
    let x = rand() * size;
    let y = rand() * size;
    let angle = rand() * Math.PI * 2;
    cCtx.strokeStyle = i % 3 === 0 ? 'rgba(92, 62, 92, 0.24)' : 'rgba(150, 46, 56, 0.28)';
    cCtx.lineWidth = 0.8 + rand() * 1.1;
    cCtx.beginPath();
    cCtx.moveTo(x, y);
    for (let seg = 0; seg < 6; seg++) {
      angle += (rand() - 0.5) * 0.85;
      x += Math.cos(angle) * (8 + rand() * 10);
      y += Math.sin(angle) * (8 + rand() * 10);
      cCtx.lineTo(x, y);
    }
    cCtx.stroke();
  }

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.wrapS = THREE.RepeatWrapping;
  colorMap.wrapT = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;

  return { colorMap, bumpMap, roughnessMap };
}

function createMuscleFiberTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#bc615e';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 64; i++) {
    const x = (i / 64) * size;
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(224, 152, 146, 0.22)' : 'rgba(116, 44, 48, 0.24)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(x + 8, size * 0.33, x - 8, size * 0.66, x, size);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function disposeMaterialMaps(mat: any) {
  if (!mat) return;
  const mapKeys = ['map', 'bumpMap', 'roughnessMap', 'normalMap', 'emissiveMap', 'alphaMap', 'metalnessMap'];
  mapKeys.forEach((k) => {
    if (mat[k] && typeof mat[k].dispose === 'function') {
      mat[k].dispose();
      mat[k] = null;
    }
  });
  if (typeof mat.dispose === 'function') mat.dispose();
}

function disposeGroup(group: THREE.Group) {
  const disposedMaterials = new Set<any>();
  group.traverse((obj) => {
    if ((obj as any).geometry) (obj as any).geometry.dispose();
    const mat = (obj as any).material;
    if (mat) {
      if (Array.isArray(mat)) {
        mat.forEach((m: any) => {
          if (!disposedMaterials.has(m)) {
            disposedMaterials.add(m);
            disposeMaterialMaps(m);
          }
        });
      } else if (!disposedMaterials.has(mat)) {
        disposedMaterials.add(mat);
        disposeMaterialMaps(mat);
      }
    }
  });
}
