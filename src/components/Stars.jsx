import React, { useMemo } from 'react';
import * as THREE from 'three';

export default function Stars() {
    const points = useMemo(() => {
        const geometry = new THREE.BufferGeometry();
        const starCount = 2000;
        const positions = new Float32Array(starCount * 3);

        for (let i = 0; i < starCount; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 200; // x
            positions[i * 3 + 1] = (Math.random() - 0.5) * 200; // y
            positions[i * 3 + 2] = (Math.random() - 0.5) * 200; // z
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        return geometry;
    }, []);

    const material = useMemo(() => {
        return new THREE.PointsMaterial({
            color: 0x000000,
            size: 0.5,
            sizeAttenuation: true,
        });
    }, []);

    return <points geometry={points} material={material} />;
}
