import { useFrame, useLoader } from '@react-three/fiber'
import { useRef, useState, useEffect } from 'react'
import { TextureLoader } from 'three'
import { useStore } from '../store/useStore'

export function Player() {
    const mesh = useRef()
    const [keys, setKeys] = useState({})

    // Load Basket Texture
    const texture = useLoader(TextureLoader, './images/basket.png')

    // Player state
    const speed = 0.15 // Slightly faster for better feel
    const boundary = 48 // Match ground size (50) with slight buffer

    const { joystickInput, isPaused } = useStore() // Get joystick input from store

    useEffect(() => {
        const handleKeyDown = (e) => setKeys((k) => ({ ...k, [e.code]: true }))
        const handleKeyUp = (e) => setKeys((k) => ({ ...k, [e.code]: false }))

        window.addEventListener('keydown', handleKeyDown)
        window.addEventListener('keyup', handleKeyUp)

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
            window.removeEventListener('keyup', handleKeyUp)
        }
    }, [])

    useEffect(() => {
        if (mesh.current) window.playerMesh = mesh.current
    }, [])

    useFrame(() => {
        if (!mesh.current || isPaused) return

        const { current: player } = mesh

        let moveX = 0
        let moveZ = 0

        // Keyboard Input
        if (keys['KeyW'] || keys['ArrowUp']) moveZ -= speed
        if (keys['KeyS'] || keys['ArrowDown']) moveZ += speed
        if (keys['KeyA'] || keys['ArrowLeft']) moveX -= speed
        if (keys['KeyD'] || keys['ArrowRight']) moveX += speed

        // Joystick Input (if active)
        if (joystickInput) {
            moveX += joystickInput.x * speed
            moveZ += joystickInput.y * speed
        }

        player.position.x += moveX
        player.position.z += moveZ

        // Boundaries
        player.position.x = Math.max(-boundary, Math.min(boundary, player.position.x))
        player.position.z = Math.max(-boundary, Math.min(boundary, player.position.z))

        // Slight tilt effect when moving
        // player.rotation.z = -moveX * 0.5 // Disable tilt for 2D sprite feel if desired, or keep it. 
        // Actually, for a 2D sprite, rotating X/Z might break the illusion if it's a flat plane. 
        // Let's keep it upright.
        player.rotation.set(0, 0, 0)
    })

    return (
        <mesh ref={mesh} position={[0, 0.75, 0]} castShadow>
            {/* 2D Plane for Basket - "Billboard" style (facing camera is best, but here fixed is requested "not in 3D") */}
            {/* If "not in 3D" means 2D sprite: */}
            <planeGeometry args={[1.5, 1.5]} />
            <meshStandardMaterial
                map={texture}
                transparent={true}
                alphaTest={0.5} // Clear cut for transparency
                side={2} // DoubleSide
            />
        </mesh>
    )
}
