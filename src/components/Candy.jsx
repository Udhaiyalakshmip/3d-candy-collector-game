import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { useStore } from '../store/useStore'
import { Vector3 } from 'three'

export function Candy({ position, id, color, scoreValue, onCollect }) {
    const mesh = useRef()
    const [rotationSpeed] = useState(() => Math.random() * 0.02 + 0.01)
    const { gameState, incrementScore, isPaused } = useStore()

    useFrame(() => {
        if (gameState !== 'playing' || isPaused || !mesh.current) return

        // Animation: Rotate and float
        mesh.current.rotation.y += rotationSpeed
        mesh.current.rotation.x += rotationSpeed
        mesh.current.position.y = position[1] + Math.sin(Date.now() / 500) * 0.2

        // Collision Detection (Simple distance check against global player mesh)
        if (window.playerMesh) {
            const distance = mesh.current.position.distanceTo(window.playerMesh.position)
            if (distance < 1.0) { // Collection radius
                incrementScore(scoreValue)
                onCollect(id)
            }
        }
    })

    return (
        <mesh ref={mesh} position={position} castShadow>
            <sphereGeometry args={[0.3, 32, 32]} />
            <meshStandardMaterial
                color={color}
                roughness={0.2}
                metalness={0.5}
                emissive={color}
                emissiveIntensity={0.2}
            />
        </mesh>
    )
}
