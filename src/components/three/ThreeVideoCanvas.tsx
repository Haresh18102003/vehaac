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
      <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 bg-slate-900/85 backdrop-blur-md px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl border border-slate-700/70 text-[10px] sm:text-[11px] font-semibold text-slate-300 flex items-center gap-1.5 sm:gap-2 pointer-events-none shadow-md z-10">
        <span
          className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full ${
            renderMode === 'sketch' ? 'bg-cyan-400 animate-ping' : 'bg-teal-400 animate-pulse'
          }`}
        />
        <span className="font-bold text-white">
          {renderMode === 'sketch' ? '📐 3D Technical Sketch' : '🎨 3D Realistic Render'}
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
      // 3. BIOLOGY: 3D RESPIRATORY LUNGS, BRONCHI & ALVEOLI
      // Trachea with cartilage rings
      const tracheaGeo = new THREE.CylinderGeometry(0.35, 0.35, 3.2, 20);
      const tracheaMat = new THREE.MeshStandardMaterial({ color: 0x93c5fd, roughness: 0.3 });
      const trachea = new THREE.Mesh(tracheaGeo, tracheaMat);
      trachea.position.set(0, 2.2, 0);
      group.add(trachea);

      // Left & Right Bronchi
      const leftBronchus = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.2, 1.8, 16), tracheaMat);
      leftBronchus.position.set(-0.8, 1.0, 0);
      leftBronchus.rotation.z = 0.55;
      group.add(leftBronchus);

      const rightBronchus = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.2, 1.8, 16), tracheaMat);
      rightBronchus.position.set(0.8, 1.0, 0);
      rightBronchus.rotation.z = -0.55;
      group.add(rightBronchus);

      // Expanding/contracting Lung Lobes Group
      const lungsGroup = new THREE.Group();
      lungsGroup.name = 'lung-lobes';
      const lungMat = new THREE.MeshStandardMaterial({
        color: 0xf43f5e,
        roughness: 0.4,
        transparent: true,
        opacity: 0.75,
      });

      const leftLungGeo = new THREE.ConeGeometry(1.8, 4.2, 24);
      leftLungGeo.scale(1.1, 1, 0.8);
      const leftLung = new THREE.Mesh(leftLungGeo, lungMat);
      leftLung.position.set(-1.8, -0.6, 0);
      leftLung.rotation.z = -0.15;
      lungsGroup.add(leftLung);

      const rightLungGeo = new THREE.ConeGeometry(2.0, 4.4, 24);
      rightLungGeo.scale(1.1, 1, 0.8);
      const rightLung = new THREE.Mesh(rightLungGeo, lungMat);
      rightLung.position.set(1.8, -0.6, 0);
      rightLung.rotation.z = 0.15;
      lungsGroup.add(rightLung);

      group.add(lungsGroup);

      // Magnified Alveolar Capillary Cluster
      const alveoliGroup = new THREE.Group();
      alveoliGroup.name = 'alveoli-cluster';
      alveoliGroup.position.set(0, -3.0, 1.0);
      for (let i = 0; i < 14; i++) {
        const alvGeo = new THREE.SphereGeometry(0.38, 16, 16);
        const alvMat = new THREE.MeshStandardMaterial({
          color: i % 2 === 0 ? 0xef4444 : 0x3b82f6,
          roughness: 0.3,
        });
        const alv = new THREE.Mesh(alvGeo, alvMat);
        const phi = Math.acos(-1 + (2 * i) / 14);
        const theta = Math.sqrt(14 * Math.PI) * phi;
        alv.position.set(0.6 * Math.cos(theta) * Math.sin(phi), 0.6 * Math.sin(theta) * Math.sin(phi), 0.6 * Math.cos(phi));
        alveoliGroup.add(alv);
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
      const breatheSpeed = (bpm / 16) * 1.8;
      const breatheAmp = (toggleState ?? true) ? 0.12 : 0.03;
      const breathe = 1 + breatheAmp * Math.sin(t * breatheSpeed);
      const lungs = group.getObjectByName('lung-lobes');
      if (lungs) lungs.scale.set(breathe, breathe, breathe);
      const alv = group.getObjectByName('alveoli-cluster');
      if (alv) {
        alv.rotation.y = t * 0.5;
        alv.scale.set(breathe, breathe, breathe);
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

function disposeGroup(group: THREE.Group) {
  group.traverse((obj) => {
    if ((obj as any).geometry) (obj as any).geometry.dispose();
    if ((obj as any).material) {
      if (Array.isArray((obj as any).material)) {
        (obj as any).material.forEach((m: any) => m.dispose());
      } else {
        (obj as any).material.dispose();
      }
    }
  });
}
