import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

function createCoffeeBeanGeometry() {
  const geo = new THREE.SphereGeometry(0.16, 28, 22);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    y *= 1.32;
    x *= 0.96;
    z *= 0.68;
    // Deep organic center S-curve crease facing +Z
    if (z > 0) {
      const sCurve = Math.sin(y * 5.2) * 0.016;
      const crease = Math.exp(-Math.pow((x - sCurve) * 16, 2)) * 0.08;
      z -= crease;
    } else {
      z *= 0.62;
    }
    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

function createBeanTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(110, 100, 12, 128, 128, 130);
  grad.addColorStop(0, '#7A401B');
  grad.addColorStop(0.45, '#4A220C');
  grad.addColorStop(1, '#1E0A02');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle dark center crease shadow
  ctx.strokeStyle = 'rgba(18, 6, 1, 0.85)';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(128, 22);
  ctx.bezierCurveTo(148, 90, 108, 165, 128, 234);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createLayeredDrinkTexture(topHex, midHex, botHex, swirlHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, topHex);
  grad.addColorStop(0.45, midHex);
  grad.addColorStop(1, botHex);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 18; i++) {
    const y = Math.random() * 512;
    const h = 12 + Math.random() * 38;
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.5, swirlHex);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, y, 512, h);
  }

  for (let i = 0; i < 2200; i++) {
    ctx.fillStyle = `rgba(255, 250, 240, ${Math.random() * 0.08})`;
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBadgeTexture(badgeColor) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.beginPath();
  ctx.arc(256, 260, 242, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = badgeColor;
  ctx.beginPath();
  ctx.arc(256, 256, 236, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(255,248,238,0.95)';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(256, 256, 212, 0, Math.PI * 2);
  ctx.stroke();

  // Bean icon
  ctx.save();
  ctx.translate(256, 150);
  ctx.rotate(0.28);
  ctx.fillStyle = '#FFF8EE';
  ctx.beginPath();
  ctx.ellipse(0, 0, 34, 48, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = badgeColor;
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(-4, -38);
  ctx.bezierCurveTo(14, -12, -14, 12, 4, 38);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = '#FFF8EE';
  ctx.textAlign = 'center';
  ctx.font = '800 72px "Anton", "Arial Narrow", sans-serif';
  ctx.fillText('COFFEE', 256, 286);
  ctx.font = '700 62px "Anton", "Arial Narrow", sans-serif';
  ctx.fillText('& CO.', 256, 356);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function CarouselStage({ flavors, virtualIndex, onStep, pointer }) {
  const count = flavors.length;
  const smoothIndexRef = useRef(virtualIndex);
  const cupRefs = useRef([]);
  const beansGroupRef = useRef();

  const cupGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -0.92),
      new THREE.Vector2(0.45, -0.92),
      new THREE.Vector2(0.61, 0.52),
      new THREE.Vector2(0.66, 0.58),
      new THREE.Vector2(0.63, 0.6),
      new THREE.Vector2(0.575, 0.52),
      new THREE.Vector2(0.42, -0.87),
      new THREE.Vector2(0.0, -0.87),
    ];
    return new THREE.LatheGeometry(pts, 56);
  }, []);

  const drinkGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -0.86),
      new THREE.Vector2(0.418, -0.86),
      new THREE.Vector2(0.57, 0.5),
      new THREE.Vector2(0.0, 0.5),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  // Smoother, tapered soft-serve whipped cream swirl
  const whipSwirlGeo = useMemo(() => {
    const points = [];
    const turns = 3.2;
    const steps = 110;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const angle = t * Math.PI * 2 * turns;
      const radius = Math.pow(1 - t * 0.92, 0.9) * 0.48;
      const y = 0.54 + t * 0.62;
      points.push(
        new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius)
      );
    }
    const curve = new THREE.CatmullRomCurve3(points);
    return new THREE.TubeGeometry(curve, 110, 0.135, 18, false);
  }, []);

  const drinkTextures = useMemo(
    () =>
      flavors.map((f) =>
        createLayeredDrinkTexture(f.topColor, f.liquidColor, f.bottomColor, f.swirlColor)
      ),
    [flavors]
  );

  const badgeTextures = useMemo(
    () => flavors.map((f) => createBadgeTexture(f.badgeColor)),
    [flavors]
  );

  const beanGeo = useMemo(() => createCoffeeBeanGeometry(), []);
  const beanTex = useMemo(() => createBeanTexture(), []);

  // Push sprinkles clearly OUTSIDE the cream contour so they pop cleanly
  const sprinkles = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => {
        const t = i / 36;
        const angle = t * Math.PI * 2 * 5.8 + i * 0.2;
        const r = Math.pow(1 - t * 0.85, 0.9) * 0.56 + 0.06;
        const y = 0.6 + t * 0.56;
        return [Math.cos(angle) * r, y, Math.sin(angle) * r];
      }),
    []
  );

  // Smaller, sleeker beans framing the outer COFFEE letters (never blocking the badge!)
  const beans = useMemo(
    () => [
      { pos: [-1.55, 0.85, 0.95], rot: [0.18, 0.35, -0.45], scale: 0.92, speed: 0.72 },
      { pos: [1.55, 0.88, 0.92], rot: [0.15, -0.3, 0.42], scale: 0.88, speed: 0.78 },
      { pos: [-2.65, 0.22, 0.55], rot: [0.25, 0.42, 0.55], scale: 0.78, speed: 0.86 },
      { pos: [2.62, 0.26, 0.52], rot: [0.22, -0.4, -0.52], scale: 0.78, speed: 0.82 },
      { pos: [-1.22, -0.05, 1.05], rot: [0.12, 0.25, 0.75], scale: 0.62, speed: 0.9 },
      { pos: [1.24, 0.0, 1.02], rot: [0.1, -0.22, -0.68], scale: 0.64, speed: 0.88 },
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const damp = 1 - Math.exp(-7.5 * delta);
    smoothIndexRef.current = THREE.MathUtils.lerp(
      smoothIndexRef.current,
      virtualIndex,
      damp
    );

    const smoothIdx = smoothIndexRef.current;

    flavors.forEach((_, idx) => {
      const mesh = cupRefs.current[idx];
      if (!mesh) return;

      const rel = idx - smoothIdx;
      const wrappedRel = ((((rel + count / 2) % count) + count) % count) - count / 2;
      const angle = (wrappedRel / count) * Math.PI * 2;

      // Wider horizontal spacing for clean breathing room around the center cup
      const x = Math.sin(angle) * 2.1;
      const z = Math.cos(angle) * 1.35 - 0.15;

      // Raised Y so the ENTIRE COFFEE & CO. logo badge & straw are clearly visible!
      const frontFactor = (Math.cos(angle) + 1) * 0.5;
      const y = THREE.MathUtils.lerp(-0.55, 0.08, Math.pow(frontFactor, 1.15));
      const scale = THREE.MathUtils.lerp(0.58, 1.05, Math.pow(frontFactor, 1.25));
      const floatY = Math.sin(t * 1.6 + idx) * (0.025 * frontFactor);

      mesh.position.set(x, y + floatY, z);
      mesh.scale.setScalar(scale);

      const transitionVel = virtualIndex - smoothIdx;
      const arcTiltZ = -Math.sin(angle) * 0.05 - transitionVel * 0.04 * frontFactor;
      const rotY = frontFactor * pointer.current.x * 0.18 + Math.sin(angle) * 0.14;
      const rotX = frontFactor * (-pointer.current.y * 0.08 + 0.03);

      mesh.rotation.set(rotX, rotY, arcTiltZ);
    });

    if (beansGroupRef.current) {
      const spinOffset = smoothIdx * 0.45;
      beansGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        beansGroupRef.current.rotation.y,
        pointer.current.x * 0.12,
        0.06
      );
      beansGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        beansGroupRef.current.rotation.x,
        -pointer.current.y * 0.06,
        0.06
      );
      beansGroupRef.current.children.forEach((bMesh, i) => {
        const b = beans[i];
        bMesh.position.y = b.pos[1] + Math.sin(t * b.speed + i) * 0.08;
        bMesh.rotation.z = b.rot[2] + spinOffset * 0.25 + Math.sin(t * 0.7 + i) * 0.12;
      });
    }
  });

  return (
    <>
      {flavors.map((flavor, idx) => (
        <group
          key={flavor.id}
          ref={(el) => (cupRefs.current[idx] = el)}
          onClick={(e) => {
            e.stopPropagation();
            const rel = idx - virtualIndex;
            const wrapped = ((((rel + count / 2) % count) + count) % count) - count / 2;
            if (Math.abs(wrapped) > 0.1) {
              onStep(wrapped > 0 ? 1 : -1);
            }
          }}
        >
          {/* Layered Marbled Frappe Beverage */}
          <mesh geometry={drinkGeo}>
            <meshStandardMaterial
              map={drinkTextures[idx]}
              roughness={0.28}
              metalness={0.04}
            />
          </mesh>

          {/* Fast Glossy Clear Plastic Cup Shell */}
          <mesh geometry={cupGeo} renderOrder={2}>
            <meshPhysicalMaterial
              color="#FFFFFF"
              transparent
              opacity={0.2}
              roughness={0.05}
              metalness={0.08}
              clearcoat={1}
              clearcoatRoughness={0.04}
              envMapIntensity={1.6}
              depthWrite={false}
            />
          </mesh>

          {/* Crisp Circular COFFEE & CO. Logo Emblem (Raised slightly for full visibility) */}
          <mesh position={[0, -0.05, 0.545]} rotation={[-0.08, 0, 0]} renderOrder={3}>
            <circleGeometry args={[0.28, 48]} />
            <meshBasicMaterial map={badgeTextures[idx]} transparent />
          </mesh>

          {/* Tall Sculpted Whipped Cream Cloud */}
          <mesh geometry={whipSwirlGeo}>
            <meshStandardMaterial color="#FFFDF7" roughness={0.46} metalness={0.0} />
          </mesh>
          <mesh position={[0, 0.55, 0]}>
            <sphereGeometry args={[0.52, 32, 22, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#FFFDF7" roughness={0.46} />
          </mesh>

          {/* Clearly Visible Topping Sprinkles / Cocoa / Berry / Pistachio Bits */}
          {sprinkles.map((pos, sIdx) => (
            <mesh key={sIdx} position={pos} renderOrder={4}>
              <sphereGeometry args={[0.024 + (sIdx % 3) * 0.005, 8, 8]} />
              <meshStandardMaterial color={flavor.sprinkleColor} roughness={0.28} />
            </mesh>
          ))}

          {/* Matching Straw (cleanly visible above cream peak) */}
          <mesh position={[0.02, 1.05, -0.02]} rotation={[0.04, 0, -0.06]}>
            <cylinderGeometry args={[0.044, 0.044, 0.92, 20]} />
            <meshStandardMaterial color={flavor.strawColor} roughness={0.22} />
          </mesh>
        </group>
      ))}

      {/* Sleek Glossy Roasted Coffee Beans with Visible Crease */}
      <group ref={beansGroupRef}>
        {beans.map((b, i) => (
          <mesh
            key={i}
            geometry={beanGeo}
            position={b.pos}
            rotation={b.rot}
            scale={b.scale}
          >
            <meshStandardMaterial
              map={beanTex}
              roughness={0.26}
              metalness={0.1}
              envMapIntensity={1.4}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}

export default function Hero3D({ flavors, virtualIndex, onStep }) {
  const pointer = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointer.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  return (
    <div onPointerMove={handlePointerMove} className="h-full w-full">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.25, 6.2], fov: 36 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.85} color="#FFF8F0" />
        <directionalLight position={[4, 6, 5]} intensity={2.0} color="#FFF3E0" />
        <directionalLight position={[-4, 3, 3]} intensity={1.1} color="#FFDDB3" />

        <Environment resolution={128}>
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#FFFFFF"
            position={[3, 4, 4]}
            scale={[6, 4, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.5}
            color="#FFE8CC"
            position={[-4, 2, 2]}
            scale={[5, 5, 1]}
            target={[0, 0, 0]}
          />
        </Environment>

        <CarouselStage
          flavors={flavors}
          virtualIndex={virtualIndex}
          onStep={onStep}
          pointer={pointer}
        />
      </Canvas>
    </div>
  );
}
