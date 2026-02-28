import { motion } from 'framer-motion'

export default function Loader() {
    return (
        <motion.div
            className="loader-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <motion.svg
                className="loader-shield"
                viewBox="0 0 100 110"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: 'backOut' }}
            >
                <defs>
                    <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#00d4ff" />
                        <stop offset="100%" stopColor="#7c3aed" />
                    </linearGradient>
                </defs>
                <path d="M50 5 L92 26 L92 58 Q92 84 50 102 Q8 84 8 58 L8 26 Z" fill="url(#shieldGrad)" opacity="0.15" />
                <path d="M50 5 L92 26 L92 58 Q92 84 50 102 Q8 84 8 58 L8 26 Z" fill="none" stroke="url(#shieldGrad)" strokeWidth="2" />
                <motion.path
                    d="M35 52 L44 62 L66 42"
                    fill="none"
                    stroke="#00d4ff"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                />
            </motion.svg>

            <motion.p
                className="loader-text"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
            >
                Initializing...
            </motion.p>

            <div className="loader-bar">
                <div className="loader-bar-fill" />
            </div>
        </motion.div>
    )
}
