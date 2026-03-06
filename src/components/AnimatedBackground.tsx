import { useRef, useMemo, useCallback } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function ParticleField() {
  const count = 200;
  const meshRef = useRef<THREE.Points>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, []);

  const velocities = useMemo(() => {
    const vel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      vel[i * 3] = (Math.random() - 0.5) * 0.005;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.005;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.002;
    }
    return vel;
  }, []);

  const { size } = useThree();

  const handlePointerMove = useCallback((e: MouseEvent) => {
    mouseRef.current.x = (e.clientX / size.width - 0.5) * 2;
    mouseRef.current.y = -(e.clientY / size.height - 0.5) * 2;
  }, [size]);

  useMemo(() => {
    window.addEventListener("mousemove", handlePointerMove);
    return () => window.removeEventListener("mousemove", handlePointerMove);
  }, [handlePointerMove]);

  useFrame(() => {
    if (!meshRef.current) return;
    const geo = meshRef.current.geometry;
    const pos = geo.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      pos[i * 3] += velocities[i * 3] + mouseRef.current.x * 0.001;
      pos[i * 3 + 1] += velocities[i * 3 + 1] + mouseRef.current.y * 0.001;
      pos[i * 3 + 2] += velocities[i * 3 + 2];
      if (Math.abs(pos[i * 3]) > 10) velocities[i * 3] *= -1;
      if (Math.abs(pos[i * 3 + 1]) > 7) velocities[i * 3 + 1] *= -1;
      if (Math.abs(pos[i * 3 + 2]) > 5) velocities[i * 3 + 2] *= -1;
    }
    geo.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#4df0e0" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

function ConnectionLines() {
  const lineRef = useRef<THREE.LineSegments>(null);
  const count = 200;

  const positions = useMemo(() => new Float32Array(count * count * 6), []);

  useFrame(({ scene }) => {
    if (!lineRef.current) return;
    const points = scene.children.find(c => c instanceof THREE.Points) as THREE.Points | undefined;
    if (!points) return;
    const pos = points.geometry.attributes.position.array as Float32Array;
    let idx = 0;
    const maxDist = 2.5;
    for (let i = 0; i < count && idx < positions.length - 6; i++) {
      for (let j = i + 1; j < count && idx < positions.length - 6; j++) {
        const dx = pos[i * 3] - pos[j * 3];
        const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
        const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < maxDist) {
          positions[idx++] = pos[i * 3];
          positions[idx++] = pos[i * 3 + 1];
          positions[idx++] = pos[i * 3 + 2];
          positions[idx++] = pos[j * 3];
          positions[idx++] = pos[j * 3 + 1];
          positions[idx++] = pos[j * 3 + 2];
        }
      }
    }
    for (let i = idx; i < idx + 60; i++) positions[i] = 0;
    const geo = lineRef.current.geometry;
    geo.setAttribute("position", new THREE.BufferAttribute(positions.slice(0, idx), 3));
    geo.attributes.position.needsUpdate = true;
    geo.setDrawRange(0, idx / 3);
  });

  return (
    <lineSegments ref={lineRef}>
      <bufferGeometry />
      <lineBasicMaterial color="#4df0e0" transparent opacity={0.08} />
    </lineSegments>
  );
}

function CircuitGrid() {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.position.x = Math.sin(clock.elapsedTime * 0.05) * 2;
  });

  const gridObjects = useMemo(() => {
    const objects: THREE.Line[] = [];
    const mat = new THREE.LineBasicMaterial({ color: "#4df0e0", transparent: true, opacity: 0.03 });
    for (let i = -10; i <= 10; i += 1.5) {
      const geo1 = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(i, -8, -5), new THREE.Vector3(i, 8, -5)]);
      const geo2 = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-10, i * 0.8, -5), new THREE.Vector3(10, i * 0.8, -5)]);
      objects.push(new THREE.Line(geo1, mat), new THREE.Line(geo2, mat));
    }
    return objects;
  }, []);

  return <group ref={ref}>{gridObjects.map((obj, i) => <primitive key={i} object={obj} />)}</group>;
}

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10" style={{ background: "linear-gradient(180deg, #05060a 0%, #0c0f1a 100%)" }}>
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }} dpr={[1, 1.5]} style={{ position: "absolute", inset: 0 }}>
        <ambientLight intensity={0.1} />
        <CircuitGrid />
        <ParticleField />
        <ConnectionLines />
      </Canvas>
      <div className="absolute inset-0 pointer-events-none animate-glow-sweep" style={{ background: "linear-gradient(90deg, transparent, hsl(174 100% 50% / 0.05), transparent)", width: "200%" }} />
    </div>
  );
}
