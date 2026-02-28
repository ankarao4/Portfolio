import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const TERMINAL_LINES = [
    { type: 'prompt', text: '$ whoami' },
    { type: 'output', text: 'golla_ankarao // ECE Student & Security Researcher' },
    { type: 'prompt', text: '$ cat skills.txt' },
    { type: 'highlight', text: '> Python | C | Kali Linux | Ethical Hacking' },
    { type: 'prompt', text: '$ git log --oneline' },
    { type: 'output', text: 'a1b2c3d  Add ML scanner for phishing URLs' },
    { type: 'output', text: 'e4f5g6h  Implement QR code threat detection' },
    { type: 'output', text: 'i7j8k9l  Add email header analysis module' },
    { type: 'prompt', text: '$ nmap -sV localhost' },
    { type: 'comment', text: '# All ports secured. No vulnerabilities found.' },
    { type: 'prompt', text: '$ echo "Ready to defend the digital world!"' },
    { type: 'highlight', text: 'Ready to defend the digital world! 🛡️' },
]

// Generate pseudo-contribution cells
function generateContrib() {
    const levels = [null, 'l1', 'l2', 'l3', 'l4']
    return Array.from({ length: 52 * 7 }, (_, i) => {
        const r = Math.random()
        if (r < 0.4) return null
        if (r < 0.65) return 'l1'
        if (r < 0.82) return 'l2'
        if (r < 0.93) return 'l3'
        return 'l4'
    })
}

const CONTRIB = generateContrib()

function Terminal() {
    const [lines, setLines] = useState([])
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })
    const idx = useRef(0)
    const started = useRef(false)

    useEffect(() => {
        if (!inView || started.current) return
        started.current = true

        const addLine = () => {
            if (idx.current >= TERMINAL_LINES.length) return
            setLines(prev => [...prev, TERMINAL_LINES[idx.current]])
            idx.current++
            setTimeout(addLine, idx.current % 2 === 0 ? 400 : 900)
        }
        setTimeout(addLine, 300)
    }, [inView])

    const typeClass = { prompt: 't-prompt', output: 't-output', highlight: 't-highlight', comment: 't-comment' }

    return (
        <div ref={ref} className="terminal">
            <div className="terminal-header">
                <div className="terminal-dot" style={{ background: '#ff5f57' }} />
                <div className="terminal-dot" style={{ background: '#febc2e' }} />
                <div className="terminal-dot" style={{ background: '#28c840' }} />
                <span className="terminal-title">bash — golla_ankarao@klu-sec</span>
            </div>
            <div className="terminal-body">
                {lines.map((line, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <span className={typeClass[line.type] || 't-output'}>{line.text}</span>
                    </motion.div>
                ))}
                <span className="t-prompt" style={{ animation: 'blink 1s step-end infinite' }}>█</span>
            </div>
        </div>
    )
}

export default function GitHub() {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

    return (
        <section id="github">
            <div className="container">
                <motion.div
                    ref={ref}
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-tag">// git.status</span>
                    <h2 className="section-title">GitHub <span className="accent">Activity</span></h2>
                    <div className="section-line" />
                </motion.div>

                <div className="github-grid">
                    <Terminal />

                    <div>
                        <motion.div
                            className="github-stats-card"
                            initial={{ opacity: 0, x: 40 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: 0.2, duration: 0.6 }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="#00d4ff">
                                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                                </svg>
                                <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', color: 'var(--neon-blue)', letterSpacing: '1px' }}>ankarao4</span>
                            </div>

                            {[
                                { label: '📁 Repositories', value: '5+' },
                                { label: '⭐ Total Stars', value: '12+' },
                                { label: '🍴 Forks', value: '3+' },
                                { label: '✅ Commits (2024)', value: '80+' },
                                { label: '🔥 Streak (days)', value: '15' },
                            ].map(stat => (
                                <div key={stat.label} className="github-stat">
                                    <span className="github-stat-label">{stat.label}</span>
                                    <span className="github-stat-value">{stat.value}</span>
                                </div>
                            ))}
                        </motion.div>

                        <motion.div
                            style={{ marginTop: '20px' }}
                            initial={{ opacity: 0 }}
                            animate={inView ? { opacity: 1 } : {}}
                            transition={{ delay: 0.4 }}
                        >
                            <p className="contrib-label">CONTRIBUTION GRAPH</p>
                            <div className="contrib-grid">
                                {CONTRIB.map((level, i) => (
                                    <div key={i} className={`contrib-cell${level ? ` ${level}` : ''}`} />
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>

                <motion.div
                    style={{ textAlign: 'center', marginTop: '40px' }}
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.5 }}
                >
                    <a
                        href="https://github.com/ankarao4"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline"
                    >
                        View GitHub Profile →
                    </a>
                </motion.div>
            </div>
        </section>
    )
}
