import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, OrbitControls, Sphere, Ring, Float } from '@react-three/drei'
import * as THREE from 'three'

const TITLES = [
    'Cybersecurity Enthusiast',
    'Python Developer',
    'Ethical Hacker',
    'ECE Student @ KL University',
    'Digital Forensics Explorer',
]

function ShieldMesh() {
    const shieldRef = useRef()
    const ringRef1 = useRef()
    const ringRef2 = useRef()

    useFrame((state) => {
        const t = state.clock.getElapsedTime()
        if (shieldRef.current) {
            shieldRef.current.rotation.y = Math.sin(t * 0.4) * 0.3
            shieldRef.current.rotation.x = Math.sin(t * 0.3) * 0.1
        }
        if (ringRef1.current) {
            ringRef1.current.rotation.z = t * 0.6
            ringRef1.current.rotation.x = t * 0.3
        }
        if (ringRef2.current) {
            ringRef2.current.rotation.z = -t * 0.4
            ringRef2.current.rotation.y = t * 0.5
        }
    })

    return (
        <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.8}>
            <group>
                {/* Core shield sphere */}
                <mesh ref={shieldRef} position={[0, 0, 0]}>
                    <sphereGeometry args={[1.3, 64, 64]} />
                    <MeshDistortMaterial
                        color="#00d4ff"
                        emissive="#0066aa"
                        emissiveIntensity={0.6}
                        metalness={0.8}
                        roughness={0.1}
                        distort={0.3}
                        speed={2}
                        wireframe={false}
                    />
                </mesh>

                {/* Inner glow sphere */}
                <mesh position={[0, 0, 0]}>
                    <sphereGeometry args={[1.1, 32, 32]} />
                    <meshStandardMaterial
                        color="#7c3aed"
                        emissive="#7c3aed"
                        emissiveIntensity={0.5}
                        transparent
                        opacity={0.25}
                        side={THREE.BackSide}
                    />
                </mesh>

                {/* Orbit ring 1 */}
                <mesh ref={ringRef1} rotation={[Math.PI / 3, 0, 0]}>
                    <torusGeometry args={[2.0, 0.018, 16, 120]} />
                    <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={1} />
                </mesh>

                {/* Orbit ring 2 */}
                <mesh ref={ringRef2} rotation={[Math.PI / 5, Math.PI / 4, 0]}>
                    <torusGeometry args={[2.5, 0.012, 16, 120]} />
                    <meshStandardMaterial color="#7c3aed" emissive="#7c3aed" emissiveIntensity={1} />
                </mesh>

                {/* Floating particles */}
                {[...Array(14)].map((_, i) => {
                    const angle = (i / 14) * Math.PI * 2
                    const r = 1.9
                    return (
                        <mesh key={i} position={[Math.cos(angle) * r, Math.sin(angle * 0.7) * 0.5, Math.sin(angle) * r]}>
                            <sphereGeometry args={[0.035, 8, 8]} />
                            <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={2} />
                        </mesh>
                    )
                })}
            </group>
        </Float>
    )
}

function ParticleBackground() {
    const points = useRef()
    const count = 1200

    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 20
        positions[i * 3 + 1] = (Math.random() - 0.5) * 20
        positions[i * 3 + 2] = (Math.random() - 0.5) * 20
    }

    useFrame((state) => {
        if (points.current) {
            points.current.rotation.y = state.clock.getElapsedTime() * 0.02
        }
    })

    return (
        <points ref={points}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[positions, 3]}
                />
            </bufferGeometry>
            <pointsMaterial size={0.03} color="#00d4ff" transparent opacity={0.5} sizeAttenuation />
        </points>
    )
}

export default function Hero() {
    const [titleIdx, setTitleIdx] = useState(0)
    const [displayed, setDisplayed] = useState('')
    const [isDeleting, setIsDeleting] = useState(false)
    const [charIdx, setCharIdx] = useState(0)

    useEffect(() => {
        const current = TITLES[titleIdx]
        let timeout

        if (!isDeleting) {
            if (charIdx < current.length) {
                timeout = setTimeout(() => {
                    setDisplayed(current.slice(0, charIdx + 1))
                    setCharIdx(c => c + 1)
                }, 65)
            } else {
                timeout = setTimeout(() => setIsDeleting(true), 2500)
            }
        } else {
            if (charIdx > 0) {
                timeout = setTimeout(() => {
                    setDisplayed(current.slice(0, charIdx - 1))
                    setCharIdx(c => c - 1)
                }, 35)
            } else {
                setIsDeleting(false)
                setTitleIdx(t => (t + 1) % TITLES.length)
            }
        }

        return () => clearTimeout(timeout)
    }, [charIdx, isDeleting, titleIdx])

    return (
        <section id="home" className="hero">
            {/* Three.js background */}
            <div className="hero-canvas">
                <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
                    <ambientLight intensity={0.3} />
                    <pointLight position={[5, 5, 5]} intensity={1} color="#00d4ff" />
                    <pointLight position={[-5, -5, -5]} intensity={0.5} color="#7c3aed" />
                    <ParticleBackground />
                </Canvas>
            </div>

            <div className="hero-content">
                {/* Left: Text */}
                <div>
                    <motion.div
                        className="hero-badge"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        AVAILABLE FOR INTERNSHIPS
                    </motion.div>

                    <motion.h1
                        className="hero-name"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35, duration: 0.7 }}
                    >
                        Golla<br />Ankarao
                    </motion.h1>

                    <motion.p
                        className="hero-typing"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        {'> '}{displayed}<span className="cursor">|</span>
                    </motion.p>

                    <motion.p
                        className="hero-description"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                    >
                        Enthusiastic ECE student (2022–2026) from KL University, Guntur. Skilled in Python, C,
                        networking, digital forensics, vulnerability testing, and Kali Linux.
                        Certified Ethical Hacker from Cisco Networking Academy.
                    </motion.p>

                    <motion.div
                        className="hero-buttons"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.75 }}
                    >
                        <a href="#projects" className="btn-primary" onClick={e => { e.preventDefault(); document.getElementById('projects').scrollIntoView({ behavior: 'smooth' }) }}>
                            <span>⚡ View Projects</span>
                        </a>
                        <a href="#contact" className="btn-outline" onClick={e => { e.preventDefault(); document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }) }}>
                            📩 Contact Me
                        </a>
                        <a
                            href="mailto:2200040096ece@gmail.com"
                            className="btn-outline"
                            style={{ borderColor: 'rgba(0,255,136,0.3)', color: 'var(--neon-green)' }}
                        >
                            ↓ Resume
                        </a>
                    </motion.div>
                </div>

                {/* Right: 3D Shield */}
                <motion.div
                    className="hero-visual"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                >
                    <Canvas camera={{ position: [0, 0, 5], fov: 55 }}>
                        <ambientLight intensity={0.5} />
                        <pointLight position={[4, 4, 4]} intensity={2} color="#00d4ff" />
                        <pointLight position={[-4, -4, -4]} intensity={1} color="#7c3aed" />
                        <pointLight position={[0, 4, 0]} intensity={0.8} color="#e879f9" />
                        <ShieldMesh />
                    </Canvas>
                </motion.div>
            </div>
        </section>
    )
}
