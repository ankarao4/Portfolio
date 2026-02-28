import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const links = ['Home', 'Skills', 'Projects', 'Certifications', 'GitHub', 'Contact']

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const scrollTo = (id) => {
        const el = document.getElementById(id.toLowerCase())
        if (el) el.scrollIntoView({ behavior: 'smooth' })
        setMenuOpen(false)
    }

    return (
        <motion.nav
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{ borderBottomColor: scrolled ? 'rgba(0,212,255,0.25)' : 'transparent' }}
        >
            <a href="#home" className="nav-logo">GA</a>

            <ul className="nav-links">
                {links.map((link, i) => (
                    <motion.li
                        key={link}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * i + 0.3 }}
                    >
                        <a
                            href={`#${link.toLowerCase()}`}
                            onClick={(e) => { e.preventDefault(); scrollTo(link) }}
                        >
                            {link}
                        </a>
                    </motion.li>
                ))}
            </ul>

            <button className="nav-hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
                <span style={{ transform: menuOpen ? 'rotate(45deg) translateY(7px)' : '' }} />
                <span style={{ opacity: menuOpen ? 0 : 1 }} />
                <span style={{ transform: menuOpen ? 'rotate(-45deg) translateY(-7px)' : '' }} />
            </button>

            {menuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                        position: 'fixed', top: '65px', left: 0, right: 0,
                        background: 'rgba(2,11,24,0.97)', backdropFilter: 'blur(16px)',
                        padding: '24px', borderBottom: '1px solid rgba(0,212,255,0.2)',
                        display: 'flex', flexDirection: 'column', gap: '16px', zIndex: 999
                    }}
                >
                    {links.map(link => (
                        <a
                            key={link}
                            href={`#${link.toLowerCase()}`}
                            style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', fontSize: '0.9rem', textDecoration: 'none' }}
                            onClick={(e) => { e.preventDefault(); scrollTo(link) }}
                        >
                            {'> '}{link}
                        </a>
                    ))}
                </motion.div>
            )}
        </motion.nav>
    )
}
