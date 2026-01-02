import { Canvas } from "@react-three/fiber";
import { useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette, Pixelation, HueSaturation } from "@react-three/postprocessing";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { ASCIIEffect } from "../effects/ASCIIEffect";
import Stars from './Stars.jsx';

function ThreeDModel() {
    const { scene } = useGLTF("/models/saturn.glb");

    scene.traverse((obj) => {
        if (obj.isMesh) {
            if (obj.name.toLowerCase().includes("mimas")) {
                obj.visible = false;
            }
            if (obj.name.toLowerCase().includes("enceladus")) {
                obj.visible = false;
            }

            const mat = obj.material;
            if (mat?.emissive) {
                mat.emissiveIntensity = 3.0;
                mat.emissive = mat.emissive.clone().multiplyScalar(4.0);
            }
        }
    });

    scene.scale.set(0.01, 0.01, 0.01);

    useFrame((state, delta) => {
        scene.rotation.y += delta * 0.1;
    });

    return <primitive object={scene} />;
}

function Background() {
    const groupRef = useRef();

    useFrame((state, delta) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += delta * 0.01;
        }
    });

    return (
        <group ref={groupRef}>
            <Stars />
        </group>
    );
}

export default function Model() {
    const asciiEffect = useMemo(
        () =>
            new ASCIIEffect({
                cellSize: 5,
                color: "#000",
                invert: false,
            }),
        []
    );

    return (
        <Canvas
            camera={{
                position: [35, 35, 200],
                fov: 45,
                near: 0.1,
                far: 500,
            }}
            gl={{
                antialias: true,
                alpha: true,
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 0.8,
            }}
            style={{ width: "100%", height: "100%" }}
        >

            <OrbitControls
                enableZoom={false}
                enablePan={false}
                minDistance={35}
                maxDistance={35}
                target={[0, 0, 0]} // Camera position
            />

            <hemisphereLight args={["#ffffff", "#000000", 0.5]} />
            <directionalLight position={[5, 10, 5]} intensity={1.2} />

            <Suspense fallback={null}>
                <Background />
                <ThreeDModel />
            </Suspense>

            <EffectComposer>
                <Bloom
                    intensity={0.5}
                    radius={0.5}
                    luminanceThreshold={0.2}
                    kernelSize={3}
                />
                <Vignette eskil={false} offset={0.5} darkness={0.7} />

                <Pixelation granularity={6}/>
                <HueSaturation saturation={-1}/>
            </EffectComposer>
        </Canvas>
    );
}
