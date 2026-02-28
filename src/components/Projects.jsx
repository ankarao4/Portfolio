import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const PROJECTS = [
    {
        number: '01',
        icon: '🕳️',
        title: 'BlackholesMLScanner',
        description:
            'Machine learning-based phishing URL and QR code detection system that analyzes extracted features and detects malicious threats in real-time using advanced feature engineering and ML classification.',
        tags: ['Python', 'Machine Learning', 'Flask', 'QR Code', 'Phishing Detection'],
        github: 'https://github.com/ankarao4/BlackholesMLscanner',
        live: 'https://blackholesmlscanner.onrender.com',
    },
    {
        number: '02',
        icon: '📧',
        title: 'Phishing Email Analyzer',
        description:
            'Tool that detects and classifies phishing emails by analyzing email headers, metadata, and content using Python automation techniques to identify malicious intent and social engineering patterns.',
        tags: ['Python', 'Email Security', 'Header Analysis', 'NLP', 'Automation'],
        github: 'https://github.com/ankarao4',
        live: null,
    },
]

function ProjectCard({ project, index }) {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 })

    return (
        <motion.div
            ref={ref}
            className="project-card"
            initial={{ opacity: 0, y: 50, rotateX: -8 }}
            animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
            transition={{ delay: index * 0.15, duration: 0.6, ease: 'backOut' }}
        >
            <span className="project-number">{project.number}</span>
            <div className="project-content">
                <span className="project-icon">{project.icon}</span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                    {project.tags.map(tag => (
                        <span key={tag} className="project-tag">{tag}</span>
                    ))}
                </div>
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                        </svg>
                        GitHub Repo
                    </a>
                    {project.live && (
                        <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-link">
                            🚀 Live Demo
                        </a>
                    )}
                </div>
            </div>
        </motion.div>
    )
}

export default function Projects() {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

    return (
        <section id="projects">
            <div className="container">
                <motion.div
                    ref={ref}
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-tag">// active_projects.json</span>
                    <h2 className="section-title">Featured <span className="accent">Projects</span></h2>
                    <div className="section-line" />
                </motion.div>

                <div className="projects-grid">
                    {PROJECTS.map((project, i) => (
                        <ProjectCard key={project.number} project={project} index={i} />
                    ))}
                </div>
            </div>
        </section>
    )
}
