import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const CERTS = [
    { badge: '⚔️', title: 'Ethical Hacker', issuer: 'Cisco Networking Academy' },
    { badge: '🔐', title: 'Introduction to Cybersecurity', issuer: 'Cisco Networking Academy' },
    { badge: '🐍', title: 'Python Essentials 1', issuer: 'Cisco Networking Academy' },
    { badge: '🐍', title: 'Python Essentials 2', issuer: 'Cisco Networking Academy' },
    { badge: '🌐', title: 'Networking Basics', issuer: 'Cisco Networking Academy' },
    { badge: '🐧', title: 'Kali Linux Basics', issuer: 'Linux Foundation' },
]

export default function Certifications() {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

    return (
        <section id="certifications">
            <div className="container">
                <motion.div
                    ref={ref}
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-tag">// certs.verify()</span>
                    <h2 className="section-title">Certifications & <span className="accent">Badges</span></h2>
                    <div className="section-line" />
                </motion.div>

                <div className="certs-grid">
                    {CERTS.map((cert, i) => (
                        <motion.div
                            key={cert.title}
                            className="cert-card"
                            initial={{ opacity: 0, scale: 0.8, y: 30 }}
                            animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
                            transition={{ delay: i * 0.1, duration: 0.5, ease: 'backOut' }}
                        >
                            <span className="cert-badge">{cert.badge}</span>
                            <p className="cert-title">{cert.title}</p>
                            <p className="cert-issuer">{cert.issuer}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
