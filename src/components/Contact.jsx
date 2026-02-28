import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Contact() {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
    const [form, setForm] = useState({ name: '', email: '', message: '' })
    const [sent, setSent] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        const mailtoLink = `mailto:2200040096ece@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.message + '\n\nFrom: ' + form.email)}`
        window.location.href = mailtoLink
        setSent(true)
        setTimeout(() => setSent(false), 3000)
    }

    return (
        <section id="contact">
            <div className="container">
                <motion.div
                    ref={ref}
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-tag">// connect.init()</span>
                    <h2 className="section-title">Get In <span className="accent">Touch</span></h2>
                    <div className="section-line" />
                </motion.div>

                <div className="contact-wrapper">
                    {/* Info side */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.2, duration: 0.6 }}
                    >
                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '32px', fontSize: '0.95rem' }}>
                            I'm always open to new opportunities, collaborations, and conversations about cybersecurity.
                            Feel free to reach out!
                        </p>

                        {[
                            { icon: '📧', label: 'Email', value: '2200040096ece@gmail.com', href: 'mailto:2200040096ece@gmail.com' },
                            { icon: '📱', label: 'Phone', value: '+91 7386452184', href: 'tel:+917386452184' },
                            { icon: '🎓', label: 'University', value: 'KL University, Guntur (2022–2026)', href: null },
                        ].map(item => (
                            <div key={item.label} className="contact-info-item">
                                <div className="contact-info-icon">{item.icon}</div>
                                <div>
                                    <p className="contact-info-label">{item.label}</p>
                                    {item.href ? (
                                        <a href={item.href} className="contact-info-value">{item.value}</a>
                                    ) : (
                                        <p className="contact-info-value">{item.value}</p>
                                    )}
                                </div>
                            </div>
                        ))}

                        <div className="social-links">
                            <a href="https://www.linkedin.com/in/golla-ankarao-302944341/" target="_blank" rel="noopener noreferrer" className="social-link">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                                LinkedIn
                            </a>
                            <a href="https://github.com/ankarao4" target="_blank" rel="noopener noreferrer" className="social-link">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                                </svg>
                                GitHub
                            </a>
                        </div>
                    </motion.div>

                    {/* Form side */}
                    <motion.form
                        className="contact-form"
                        initial={{ opacity: 0, x: 40 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        onSubmit={handleSubmit}
                    >
                        <div className="form-group">
                            <label className="form-label" htmlFor="contact-name">Name</label>
                            <input
                                id="contact-name"
                                type="text"
                                className="form-input"
                                placeholder="Your name"
                                value={form.name}
                                onChange={e => setForm({ ...form, name: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="contact-email">Email</label>
                            <input
                                id="contact-email"
                                type="email"
                                className="form-input"
                                placeholder="your@email.com"
                                value={form.email}
                                onChange={e => setForm({ ...form, email: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="contact-message">Message</label>
                            <textarea
                                id="contact-message"
                                className="form-textarea"
                                placeholder="Your message..."
                                value={form.message}
                                onChange={e => setForm({ ...form, message: e.target.value })}
                                required
                            />
                        </div>
                        <motion.button
                            type="submit"
                            className="btn-primary"
                            style={{ width: '100%', justifyContent: 'center' }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <span>{sent ? '✅ Message Sent!' : '🚀 Send Message'}</span>
                        </motion.button>
                    </motion.form>
                </div>
            </div>
        </section>
    )
}
