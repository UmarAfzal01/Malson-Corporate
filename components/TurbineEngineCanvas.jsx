'use client';

import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, ContactShadows, Lightformer, useGLTF } from '@react-three/drei';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

const MODEL_URL = '/model/engine.glb';

function EngineModel({ scrollProgressRef }) {
  const groupRef = useRef(null);

  const gltf = useGLTF(MODEL_URL, true, true, (loader) => {
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath(
      'https://www.gstatic.com/draco/versioned/decoders/1.5.6/'
    );
    loader.setDRACOLoader(dracoLoader);
    loader.setMeshoptDecoder(MeshoptDecoder);
  });

  const { normalizedScene, baseScale, centerOffset } = useMemo(() => {
    const cloned = gltf.scene.clone(true);

    cloned.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;

        if (child.geometry && !child.geometry.attributes.normal) {
          child.geometry.computeVertexNormals();
        }

        const materials = Array.isArray(child.material)
          ? child.material
          : [child.material];

        materials.forEach((mat) => {
          if (!mat) return;
          if ('envMapIntensity' in mat) {
            mat.envMapIntensity = 1.65;
          }
          if (mat.color) {
            const luminance =
              0.2126 * mat.color.r + 0.7152 * mat.color.g + 0.0722 * mat.color.b;
            if (luminance < 0.04) {
              mat.color.offsetHSL(0, 0, 0.08);
            }
          }
          mat.needsUpdate = true;
        });
      }
    });

    const box = new THREE.Box3().setFromObject(cloned);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const scale = 2.25 / maxDim;

    return {
      normalizedScene: cloned,
      baseScale: scale,
      centerOffset: [-center.x * scale, -center.y * scale, -center.z * scale],
    };
  }, [gltf.scene]);

useFrame(() => {
    const p = scrollProgressRef.current ?? 0;
    if (!groupRef.current) return;

    // Further right at p = 1, while keeping the vertical centering and scale
    const targetPosX = p * 1.5;
    const targetPosY = -0.05 + p * 0.015;
    const targetScale = 1.0 + p * 0.2;

    // Starts at Math.PI / 2 and angles further left on screen as scroll progresses
    const targetRotY = Math.PI / 2 + p * Math.PI * 2 - p * 0.45;
    const targetRotX = Math.sin(p * Math.PI) * 0.07;
    const targetRotZ = Math.sin(p * Math.PI) * -0.025;

    groupRef.current.position.x += (targetPosX - groupRef.current.position.x) * 0.1;
    groupRef.current.position.y += (targetPosY - groupRef.current.position.y) * 0.1;

    const nextScale =
      groupRef.current.scale.x + (targetScale - groupRef.current.scale.x) * 0.1;
    groupRef.current.scale.setScalar(nextScale);

    groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.1;
    groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.1;
    groupRef.current.rotation.z += (targetRotZ - groupRef.current.rotation.z) * 0.1;
  });

  return (
    <group ref={groupRef} position={[0, -0.05, 0]}>
      <primitive
        object={normalizedScene}
        scale={baseScale}
        position={centerOffset}
      />
    </group>
  );
}

useGLTF.preload(MODEL_URL);

export default function TurbineEngineCanvas({ scrollProgressRef }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.25, 4.8], fov: 38 }}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.85} />
      <hemisphereLight args={['#FFFFFF', '#9AA59E', 1.1]} />
      <directionalLight
        position={[4, 6, 5]}
        intensity={2.2}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-5, 2, 4]} intensity={1.35} />
      <directionalLight position={[0, -4, -4]} intensity={0.9} />

      <Environment resolution={256} environmentIntensity={1.6}>
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#FFFFFF"
          position={[0, 6, 1]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[12, 8, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#F7FAF8"
          position={[-6, 1, 5]}
          rotation={[0, Math.PI / 4, 0]}
          scale={[8, 6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#FFFFFF"
          position={[6, 1, 5]}
          rotation={[0, -Math.PI / 4, 0]}
          scale={[8, 6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#E6ECE8"
          position={[0, -5, 2]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[12, 10, 1]}
        />
      </Environment>

      <EngineModel scrollProgressRef={scrollProgressRef} />

      <ContactShadows
        position={[0.65, -1.45, 0]}
        opacity={0.45}
        scale={7.5}
        blur={2.4}
        far={3.5}
        color="#262626"
      />
    </Canvas>
  );
}