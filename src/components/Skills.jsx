import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const SKILLS = [
    {
        icon: '🐍',
        title: 'Programming',
        tags: ['Python', 'C', 'Scripting', 'Automation'],
    },
    {
        icon: '🛡️',
        title: 'Cybersecurity',
        tags: ['Digital Forensics', 'Vulnerability Testing', 'Kali Linux', 'Ethical Hacking'],
    },
    {
        icon: '🤖',
        title: 'Machine Learning',
        tags: ['ML for Security', 'Phishing Detection', 'URL Analysis', 'Feature Engineering'],
    },
    {
        icon: '🌐',
        title: 'Networking',
        tags: ['Network Fundamentals', 'TCP/IP', 'Protocols', 'Network Security'],
    },
    {
        icon: '🔧',
        title: 'Tools & Platforms',
        tags: ['VS Code', 'GitHub', 'Flask', 'Linux CLI'],
    },
    {
        icon: '🔍',
        title: 'Security Testing',
        tags: ['Penetration Testing', 'QR Code Analysis', 'Threat Detection', 'OSINT'],
    },
]

function SkillCard({ skill, index }) {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })

    return (
        <motion.div
            ref={ref}
            className="skill-card"
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: index * 0.1, duration: 0.5 }}
        >
            <span className="skill-icon">{skill.icon}</span>
            <p className="skill-card-title">{skill.title}</p>
            <div className="skill-tags">
                {skill.tags.map(tag => (
                    <span key={tag} className="skill-tag">{tag}</span>
                ))}
            </div>
        </motion.div>
    )
}

export default function Skills() {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

    return (
        <section id="skills">
            <div className="container">
                <motion.div
                    ref={ref}
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-tag">// skill_set.exe</span>
                    <h2 className="section-title">Technical <span className="accent">Arsenal</span></h2>
                    <div className="section-line" />
                </motion.div>

                <div className="skills-grid">
                    {SKILLS.map((skill, i) => (
                        <SkillCard key={skill.title} skill={skill} index={i} />
                    ))}
                </div>
            </div>
        </section>
    )
}
