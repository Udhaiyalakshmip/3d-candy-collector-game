import { useEffect, useRef, useState } from 'react'
import { useStore } from '../store/useStore'

export function Joystick() {
    const { setJoystickInput, togglePause, isPaused } = useStore()
    const stickRef = useRef(null)
    const baseRef = useRef(null)
    const [active, setActive] = useState(false)
    const startTimeRef = useRef(0)
    const startPosRef = useRef({ x: 0, y: 0 })

    useEffect(() => {
        const base = baseRef.current
        const stick = stickRef.current
        if (!base || !stick) return

        const handleStart = (e) => {
            e.preventDefault()
            setActive(true)
            startTimeRef.current = Date.now()
            const point = e.touches ? e.touches[0] : e
            startPosRef.current = { x: point.clientX, y: point.clientY }
            updatePosition(point)
        }

        const handleMove = (e) => {
            if (!active) return
            e.preventDefault()
            updatePosition(e.touches ? e.touches[0] : e)
        }

        const handleEnd = (e) => {
            e.preventDefault()
            setActive(false)
            setJoystickInput({ x: 0, y: 0 })
            stick.style.transform = `translate(0px, 0px)`

            // Tap detection
            const endTime = Date.now()
            const timeDiff = endTime - startTimeRef.current

            // Calculate distance
            let clientX, clientY
            if (e.changedTouches && e.changedTouches.length > 0) {
                clientX = e.changedTouches[0].clientX
                clientY = e.changedTouches[0].clientY
            } else {
                clientX = e.clientX
                clientY = e.clientY
            }

            const dist = Math.hypot(clientX - startPosRef.current.x, clientY - startPosRef.current.y)

            // Only toggle if quick tap AND minimal movement
            if (timeDiff < 200 && dist < 15) {
                togglePause()
            }
        }

        const updatePosition = (touch) => {
            if (isPaused) return // Prevent movement if paused? Or allow movement but game logic ignores? 
            // Better to allow movement of stick but game ignores it, OR simple:
            // If we want the stick itself to be the button, we shouldn't block it.

            const rect = base.getBoundingClientRect()
            const centerX = rect.width / 2
            const centerY = rect.height / 2

            const x = touch.clientX - rect.left - centerX
            const y = touch.clientY - rect.top - centerY

            const distance = Math.min(Math.hypot(x, y), rect.width / 2)
            const angle = Math.atan2(y, x)

            const moveX = Math.cos(angle) * distance
            const moveY = Math.sin(angle) * distance

            stick.style.transform = `translate(${moveX}px, ${moveY}px)`

            // Normalize output -1 to 1
            setJoystickInput({
                x: moveX / (rect.width / 2),
                y: moveY / (rect.height / 2)
            })
        }

        base.addEventListener('mousedown', handleStart)
        base.addEventListener('touchstart', handleStart, { passive: false })

        window.addEventListener('mousemove', handleMove)
        window.addEventListener('touchmove', handleMove, { passive: false })

        window.addEventListener('mouseup', handleEnd)
        window.addEventListener('touchend', handleEnd)

        return () => {
            base.removeEventListener('mousedown', handleStart)
            base.removeEventListener('touchstart', handleStart)
            window.removeEventListener('mousemove', handleMove)
            window.removeEventListener('touchmove', handleMove)
            window.removeEventListener('mouseup', handleEnd)
            window.removeEventListener('touchend', handleEnd)
        }
    }, [active, setJoystickInput, togglePause, isPaused])


    return (
        <div className="joystick-zone">
            <div ref={baseRef} className="joystick-base">
                <div className="arrow arrow-up">▲</div>
                <div className="arrow arrow-down">▼</div>
                <div className="arrow arrow-left">◀</div>
                <div className="arrow arrow-right">▶</div>
                <div ref={stickRef} className="joystick-stick" />
            </div>
        </div>
    )
}
