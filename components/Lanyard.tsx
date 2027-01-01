"use client";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import {
  Canvas,
  useFrame,
  useThree,
  type ThreeEvent,
} from "@react-three/fiber";
import { useCursor, useGLTF, useTexture } from "@react-three/drei";
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useBeforePhysicsStep,
  useRopeJoint,
  useSphericalJoint,
  type RapierRigidBody,
  type RigidBodyProps,
} from "@react-three/rapier";
import { StrapGeometry } from "@/components/strap-geometry";
import * as THREE from "three";

const cardGLB = "/lanyard/card.glb";
const lanyard = "/lanyard/strap.svg";
const step = 1 / 60;
const gravity = 46;
const anchorHeight = 4.4;

interface LanyardProps {
  onReady: () => void;
  onUnavailable: () => void;
}

export default function Lanyard({ onReady, onUnavailable }: LanyardProps) {
  const container = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = container.current;
    element?.addEventListener("webglcontextlost", onUnavailable, true);
    return () =>
      element?.removeEventListener("webglcontextlost", onUnavailable, true);
  }, [onUnavailable]);

  return (
    <div ref={container} className="h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 14], fov: 14.7 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.65} />
        <directionalLight position={[-3, 5, 6]} intensity={2.05} />
        <directionalLight position={[3, 0, -5]} intensity={1.8} />
        <Suspense fallback={null}>
          <Physics
            gravity={[0, -gravity, 0]}
            timeStep={step}
            updatePriority={-1}
          >
            <Band onReady={onReady} />
          </Physics>
        </Suspense>
      </Canvas>
    </div>
  );
}

type BandProps = Pick<LanyardProps, "onReady">;

// The two faces occupy the left and right halves of the model's UV atlas.
// Keep the portrait crop and printed artwork aligned with .identity-badge.
function useBadgeMap(base: THREE.Texture) {
  const [photo, print] = useTexture([
    "/images/ahmad-portrait.jpeg",
    "/lanyard/badge.svg",
  ]);
  const map = useMemo(() => {
    const canvas = document.createElement("canvas");
    const baseImage = base.image as HTMLImageElement;
    canvas.width = baseImage.width;
    canvas.height = baseImage.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Unable to create the badge texture");
    const width = canvas.width / 2;
    const height = canvas.height * 0.756;
    ctx.drawImage(baseImage, 0, 0);
    for (const x of [0, width]) {
      ctx.save();
      ctx.translate(x, 0);
      ctx.scale(width, height);
      ctx.beginPath();
      ctx.rect(0, 0, 1, 1);
      ctx.clip();
      ctx.fillStyle = "#131418";
      ctx.fillRect(0, 0, 1, 1);
      ctx.drawImage(
        photo.image as HTMLImageElement,
        -0.14,
        0.025,
        1.28,
        1.28 * 0.72,
      );
      ctx.drawImage(print.image as HTMLImageElement, 0, 0, 1, 1);
      ctx.restore();
    }
    const composite = new THREE.CanvasTexture(canvas);
    composite.colorSpace = THREE.SRGBColorSpace;
    composite.flipY = base.flipY;
    composite.anisotropy = 8;
    return composite;
  }, [base, photo, print]);
  useEffect(() => () => map.dispose(), [map]);
  return map;
}
type LanyardRigidBody = RapierRigidBody & {
  lerped?: THREE.Vector3;
};

// Preserve the exact pickup position. Resistance builds near each edge.
function pull(start: number, distance: number, min: number, max: number) {
  const room = Math.max(0.001, distance < 0 ? start - min : max - start);
  return start + room * Math.tanh(distance / room);
}

// The end of the tether rises as it travels away from the center.
const lift = (x: number) => Math.min(0.14, 0.16 * x * x);

function spring(
  velocity: number,
  distance: number,
  stiffness: number,
  damping: number,
) {
  return (velocity + distance * stiffness * step) / (1 + damping * step);
}

function Band({ onReady }: BandProps) {
  const model = useRef<THREE.Group>(null!);
  const [strap] = useState(() => new StrapGeometry());
  useEffect(() => () => strap.dispose(), [strap]);
  const fixed = useRef<RapierRigidBody>(null!);
  const j1 = useRef<LanyardRigidBody>(null!);
  const j2 = useRef<LanyardRigidBody>(null!);
  const j3 = useRef<RapierRigidBody>(null!);
  const card = useRef<RapierRigidBody>(null!);

  const rot = new THREE.Quaternion();
  const tilt = new THREE.Euler();
  const pointer = useThree((state) => state.pointer);
  const viewport = useThree((state) => state.viewport);
  const canvas = useThree((state) => state.gl.domElement);

  const segmentProps: RigidBodyProps = {
    type: "dynamic",
    canSleep: true,
    colliders: false,
    angularDamping: 1.9,
    linearDamping: 1.55,
  };

  const getLerped = (body: LanyardRigidBody): THREE.Vector3 => {
    if (!body.lerped) {
      body.lerped = new THREE.Vector3().copy(body.translation());
    }

    return body.lerped;
  };

  const { nodes, materials } = useGLTF(cardGLB) as unknown as {
    nodes: Record<"card" | "clip" | "clamp", THREE.Mesh>;
    materials: {
      base: THREE.MeshStandardMaterial & { map: THREE.Texture };
    };
  };
  const sourceTexture = useTexture(lanyard);
  const texture = useMemo(() => {
    const copy = sourceTexture.clone();
    copy.wrapS = THREE.RepeatWrapping;
    copy.colorSpace = THREE.SRGBColorSpace;
    copy.anisotropy = 8;
    return copy;
  }, [sourceTexture]);
  useEffect(() => () => texture.dispose(), [texture]);
  const cardMap = useBadgeMap(materials.base.map);
  const [curve] = useState(
    () =>
      new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(),
          new THREE.Vector3(),
          new THREE.Vector3(),
          new THREE.Vector3(),
        ],
        false,
        "chordal",
      ),
  );
  const [dragged, drag] = useState<
    | false
    | {
        pointerX: number;
        pointerY: number;
        x: number;
        y: number;
      }
  >(false);
  const wasHeld = useRef(false);
  const time = useRef(0);
  const [hovered, hover] = useState(false);

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1]);
  useSphericalJoint(j3, card, [
    [0, 0, 0],
    [0, 1.45, 0],
  ]);

  useCursor(hovered && !dragged, "grab", "", canvas);
  useCursor(!!dragged, "grabbing", "", canvas);
  useEffect(() => {
    const release = () => drag(false);
    window.addEventListener("blur", release);
    return () => window.removeEventListener("blur", release);
  }, []);

  // Keep the card dynamic throughout the gesture. The rope, the hand and
  // gravity act on the same body, so letting go preserves the swing.
  useBeforePhysicsStep(() => {
    const body = card.current;
    if (!body || !fixed.current) return;
    time.current += step;
    const p = body.translation();
    const v = body.linvel();
    const spin = body.angvel();
    tilt.setFromQuaternion(rot.copy(body.rotation()), "YXZ");

    const reach = THREE.MathUtils.clamp(
      (viewport.width / 2 - 0.88) / 1.22,
      0.25,
      1,
    );
    let extension = 0;
    if (dragged) {
      const dx = ((pointer.x - dragged.pointerX) * viewport.width) / 2;
      const dy = ((pointer.y - dragged.pointerY) * viewport.height) / 2;
      const x = pull(dragged.x, dx, -reach, reach);
      const y = pull(
        dragged.y,
        dy + lift(x) - lift(dragged.x),
        -0.18 + lift(x),
        0.44,
      );
      const turn = Math.tanh(dx * 1.8);
      extension = Math.max(0, -y - 0.05 + (x * x) / 8);
      body.setLinvel(
        {
          x: spring(v.x, x - p.x, 970, 44),
          y: spring(v.y, y - p.y, 970, 44) + gravity * step,
          z: spring(v.z, 0.08 - p.z, 120, 19),
        },
        true,
      );
      body.setAngvel(
        {
          x: spring(spin.x, -y * 0.36 - tilt.x, 140, 18),
          y: spring(spin.y, turn * 0.43 - tilt.y, 130, 15),
          z: spring(spin.z, x * 0.25 - tilt.z, 190, 18),
        },
        true,
      );
    } else {
      // A flick should travel farther than a slow release without launching
      // the card out of view on the first frame after a fast pointer move.
      if (wasHeld.current) {
        const speed = 3 * Math.max(0.08, reach - Math.abs(p.x));
        v.x = THREE.MathUtils.clamp(v.x, -speed, speed);
        v.y = THREE.MathUtils.clamp(v.y, -1.4, 1.4);
        spin.z = THREE.MathUtils.clamp(spin.z, -1, 1);
      }
      const breeze = Math.sin(time.current * 2.15);
      const yaw = hovered ? pointer.x * 0.32 : breeze * 0.036;
      v.x += (hovered ? pointer.x * 1.6 : breeze * 0.24) * step;
      body.setLinvel(v, true);
      body.setAngvel(
        {
          x: spin.x,
          y: spring(spin.y, yaw - tilt.y, 24, 4),
          z: spin.z,
        },
        true,
      );
    }
    wasHeld.current = !!dragged;
    const anchor = fixed.current.translation();
    anchor.y += (anchorHeight - extension - anchor.y) * 0.22;
    fixed.current.setNextKinematicTranslation(anchor);
  });

  const rendered = useRef(false);
  useFrame((state, delta) => {
    if (
      !rendered.current &&
      card.current &&
      !state.gl.getContext().isContextLost()
    ) {
      rendered.current = true;
      onReady();
    }
    if (fixed.current && model.current) {
      [j1, j2].forEach((ref) => {
        const lerped = getLerped(ref.current);
        const clampedDistance = Math.max(
          0.1,
          Math.min(1, lerped.distanceTo(ref.current.translation())),
        );
        lerped.lerp(
          ref.current.translation(),
          1 - Math.exp(-delta * (12 + clampedDistance * 38)),
        );
      });
      curve.points[1].copy(getLerped(j2.current));
      curve.points[2].copy(getLerped(j1.current));
      curve.points[3].copy(fixed.current.translation());
      // Rapier interpolates the visible badge between physics ticks.
      model.current.updateWorldMatrix(true, false);
      strap.update(model.current.matrixWorld, curve);
    }
  });

  return (
    <>
      <group position={[0, anchorHeight, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="kinematicPosition" />
        <RigidBody
          position={[-0.06, -0.995, 0]}
          ref={j1}
          {...segmentProps}
          type="dynamic"
        >
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody
          position={[-0.12, -1.99, 0]}
          ref={j2}
          {...segmentProps}
          type="dynamic"
        >
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody
          position={[-0.18, -2.985, 0]}
          ref={j3}
          {...segmentProps}
          type="dynamic"
        >
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody
          position={[-0.28, -4.43, 0]}
          rotation={[0, -0.07, -0.07]}
          ref={card}
          {...segmentProps}
        >
          <CuboidCollider args={[0.8, 1.125, 0.01]} />
          <group
            ref={model}
            scale={2.25}
            position={[0, -1.2, -0.05]}
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerCancel={() => drag(false)}
            onLostPointerCapture={() => drag(false)}
            onPointerUp={(e: ThreeEvent<PointerEvent>) => {
              (e.target as Element).releasePointerCapture(e.pointerId);
              drag(false);
            }}
            onPointerDown={(e: ThreeEvent<PointerEvent>) => {
              if (e.button !== 0) return;
              e.stopPropagation();
              (e.target as Element).setPointerCapture(e.pointerId);
              const { x, y } = card.current.translation();
              drag({ pointerX: e.pointer.x, pointerY: e.pointer.y, x, y });
            }}
          >
            <mesh geometry={nodes.card.geometry}>
              <meshPhysicalMaterial
                map={cardMap}
                toneMapped={false}
                clearcoat={0.42}
                clearcoatRoughness={0.32}
                roughness={0.72}
              />
            </mesh>
            {[nodes.clip, nodes.clamp].map((part) => (
              <mesh key={part.uuid} geometry={part.geometry}>
                <meshStandardMaterial
                  color="#e2e2e6"
                  roughness={0.32}
                  metalness={0.44}
                />
              </mesh>
            ))}
          </group>
        </RigidBody>
      </group>
      <mesh geometry={strap} frustumCulled={false}>
        <meshStandardMaterial
          map={texture}
          side={THREE.DoubleSide}
          roughness={0.9}
          toneMapped={false}
        />
      </mesh>
    </>
  );
}
