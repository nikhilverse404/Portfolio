import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const PALETTE = {
  surface: 0x23242a,
  surfaceAlt: 0x292a32,
  line: 0x3a3b43,
  muted: 0x9a9ba3,
  text: 0xececee,
};

/**
 * Interactive Three.js 3D scene representing modular software architecture,
 * algorithmic problem solving, and connected systems.
 */
export default function Hero3D() {
  const containerRef = useRef(null);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglReady(false);
      return undefined;
    }

    if (!renderer.getContext()) {
      renderer.dispose();
      setWebglReady(false);
      return undefined;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0.15, 7.2);

    // Subtle monochrome studio lighting
    const ambientLight = new THREE.AmbientLight(PALETTE.muted, 1.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(PALETTE.text, 2.2);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(PALETTE.muted, 1.4);
    rimLight.position.set(-5, -3, -4);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    rootGroup.rotation.set(0.32, -0.45, 0.08);
    scene.add(rootGroup);

    // Track disposable resources for clean unmount
    const geometries = [];
    const materials = [];
    const trackGeo = (g) => { geometries.push(g); return g; };
    const trackMat = (m) => { materials.push(m); return m; };

    // 1. 3x3x3 Modular Algorithmic Cube Matrix
    const matrixGroup = new THREE.Group();
    rootGroup.add(matrixGroup);

    const cubeSize = 0.42;
    const step = 0.52;
    const unitCubeGeo = trackGeo(new THREE.BoxGeometry(cubeSize, cubeSize, cubeSize));
    const unitEdgesGeo = trackGeo(new THREE.EdgesGeometry(unitCubeGeo));

    const blockMat = trackMat(new THREE.MeshStandardMaterial({
      color: PALETTE.surface,
      roughness: 0.45,
      metalness: 0.35,
    }));
    const activeBlockMat = trackMat(new THREE.MeshStandardMaterial({
      color: PALETTE.surfaceAlt,
      emissive: PALETTE.text,
      emissiveIntensity: 0.08,
      roughness: 0.35,
      metalness: 0.45,
    }));
    const edgeMat = trackMat(new THREE.LineBasicMaterial({
      color: PALETTE.line,
      transparent: true,
      opacity: 0.95,
    }));
    const activeEdgeMat = trackMat(new THREE.LineBasicMaterial({
      color: PALETTE.muted,
      transparent: true,
      opacity: 0.9,
    }));

    const blocks = [];
    for (let x = -1; x <= 1; x += 1) {
      for (let y = -1; y <= 1; y += 1) {
        for (let z = -1; z <= 1; z += 1) {
          const isCornerOrCenter = (Math.abs(x) + Math.abs(y) + Math.abs(z)) === 3 || (x === 0 && y === 0 && z === 0);
          const block = new THREE.Mesh(unitCubeGeo, isCornerOrCenter ? activeBlockMat : blockMat);
          const edges = new THREE.LineSegments(unitEdgesGeo, isCornerOrCenter ? activeEdgeMat : edgeMat);
          block.add(edges);

          const basePos = new THREE.Vector3(x * step, y * step, z * step);
          block.position.copy(basePos);
          matrixGroup.add(block);

          blocks.push({
            mesh: block,
            basePos,
            dir: basePos.clone().normalize(),
            phase: (x + 1) * 0.7 + (y + 1) * 1.1 + (z + 1) * 0.9,
            isAccent: isCornerOrCenter,
          });
        }
      }
    }

    // 2. Outer Geodesic Wireframe Graph & Vertex Nodes
    const graphGroup = new THREE.Group();
    rootGroup.add(graphGroup);

    const icoGeo = trackGeo(new THREE.IcosahedronGeometry(1.92, 0));
    const icoWireGeo = trackGeo(new THREE.WireframeGeometry(icoGeo));
    const icoWireMat = trackMat(new THREE.LineBasicMaterial({
      color: PALETTE.line,
      transparent: true,
      opacity: 0.55,
    }));
    const graphWire = new THREE.LineSegments(icoWireGeo, icoWireMat);
    graphGroup.add(graphWire);

    const nodeGeo = trackGeo(new THREE.SphereGeometry(0.055, 12, 12));
    const nodeMat = trackMat(new THREE.MeshBasicMaterial({ color: PALETTE.text }));
    const posAttr = icoGeo.getAttribute("position");
    const uniqueVerts = [];
    for (let i = 0; i < posAttr.count; i += 1) {
      const v = new THREE.Vector3().fromBufferAttribute(posAttr, i);
      if (!uniqueVerts.some((u) => u.distanceToSquared(v) < 0.001)) {
        uniqueVerts.push(v);
        const node = new THREE.Mesh(nodeGeo, nodeMat);
        node.position.copy(v);
        graphGroup.add(node);
      }
    }

    // 3. Precision Orbital Gyro Rings + Orbiting Data Satellites
    const orbitSpecs = [
      { radius: 2.38, tiltX: 1.12, tiltZ: 0.42, speed: 0.55, satCount: 2 },
      { radius: 2.72, tiltX: -0.78, tiltZ: -0.65, speed: -0.38, satCount: 2 },
    ];
    const ringMat = trackMat(new THREE.MeshBasicMaterial({
      color: PALETTE.line,
      transparent: true,
      opacity: 0.65,
    }));
    const satGeo = trackGeo(new THREE.OctahedronGeometry(0.085, 0));
    const satMat = trackMat(new THREE.MeshStandardMaterial({
      color: PALETTE.text,
      emissive: PALETTE.text,
      emissiveIntensity: 0.25,
      roughness: 0.25,
      metalness: 0.5,
    }));

    const orbits = orbitSpecs.map((spec) => {
      const orbitGroup = new THREE.Group();
      orbitGroup.rotation.set(spec.tiltX, 0, spec.tiltZ);
      rootGroup.add(orbitGroup);

      const ringGeo = trackGeo(new THREE.TorusGeometry(spec.radius, 0.009, 8, 96));
      const ring = new THREE.Mesh(ringGeo, ringMat);
      orbitGroup.add(ring);

      const satellites = [];
      for (let i = 0; i < spec.satCount; i += 1) {
        const sat = new THREE.Mesh(satGeo, satMat);
        orbitGroup.add(sat);
        satellites.push({
          mesh: sat,
          angleOffset: (i * Math.PI * 2) / spec.satCount,
        });
      }

      return { ...spec, group: orbitGroup, satellites };
    });

    // 4. Subtle Ambient Bit Particles in Depth
    const particleCount = 38;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const radius = 2.6 + Math.random() * 1.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particlesGeo = trackGeo(new THREE.BufferGeometry());
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particlesMat = trackMat(new THREE.PointsMaterial({
      color: PALETTE.muted,
      size: 0.045,
      transparent: true,
      opacity: 0.55,
    }));
    const particles = new THREE.Points(particlesGeo, particlesMat);
    rootGroup.add(particles);

    // Resize handling
    const updateSize = () => {
      const width = container.clientWidth || 400;
      const height = container.clientHeight || 400;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    // Pointer hover parallax & drag rotation
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0;
    let velY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      container.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        targetTiltY = nx * 0.25;
        targetTiltX = ny * 0.18;
      }
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      velY = dx * 0.008;
      velX = dy * 0.008;
      rootGroup.rotation.y += velY;
      rootGroup.rotation.x += velX;
    };

    const onPointerUp = (e) => {
      isDragging = false;
      container.releasePointerCapture?.(e.pointerId);
    };

    const onPointerLeave = () => {
      targetTiltX = 0;
      targetTiltY = 0;
      isDragging = false;
    };

    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    container.addEventListener("pointerleave", onPointerLeave);

    // Animation loop
    let frameId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const t = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        // Gentle harmonic expansion of the 3x3x3 modular blocks
        for (let i = 0; i < blocks.length; i += 1) {
          const b = blocks[i];
          const wave = Math.sin(t * 1.45 + b.phase) * 0.07 + 0.05;
          b.mesh.position.copy(b.basePos).addScaledVector(b.dir, wave);
        }

        // Counter-rotating geodesic graph and particles
        graphGroup.rotation.y = -t * 0.18;
        graphGroup.rotation.x = Math.sin(t * 0.35) * 0.12;
        particles.rotation.y = t * 0.06;

        // Orbiting satellite data nodes
        orbits.forEach((orbit) => {
          orbit.satellites.forEach((sat) => {
            const angle = t * orbit.speed + sat.angleOffset;
            sat.mesh.position.set(
              Math.cos(angle) * orbit.radius,
              Math.sin(angle) * orbit.radius,
              0
            );
            sat.mesh.rotation.x = t * 1.4;
            sat.mesh.rotation.y = t * 1.1;
          });
        });

        if (!isDragging) {
          rootGroup.rotation.y += 0.0038 + velY;
          rootGroup.rotation.x += velX;
          velX *= 0.92;
          velY *= 0.92;
        }
      } else if (!isDragging) {
        rootGroup.rotation.y += velY;
        rootGroup.rotation.x += velX;
        velX *= 0.9;
        velY *= 0.9;
      }

      // Smooth camera tilt from cursor parallax
      camera.position.x += (targetTiltY - camera.position.x) * 0.06;
      camera.position.y += (0.15 - targetTiltX - camera.position.y) * 0.06;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(renderFrame);
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointerleave", onPointerLeave);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!webglReady) {
    return (
      <div className="portrait-placeholder">
        <div className="portrait-initials">NN<span>.</span></div>
        <p>CURIOUS BY NATURE<br />BUILDER BY CHOICE</p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="hero-3d-stage"
      role="img"
      aria-label="Interactive 3D modular architecture and algorithmic node visualization"
    />
  );
}

