export default function Footer() {
    return (
        <footer>
            <p className="footer-text" style={{ marginBottom: '10px' }}>
                🌐 Live at&nbsp;
                <a
                    href="https://golla-ankarao-portfolio.pages.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--neon-blue)', textDecoration: 'none', fontFamily: 'var(--font-mono)' }}
                >
                    golla-ankarao-portfolio.pages.dev
                </a>
            </p>
            <p className="footer-text">
                Designed &amp; Built with 💙 by <span>Golla Ankarao</span> &nbsp;|&nbsp;
                ECE Student @ KL University &nbsp;|&nbsp;
                <span>2025</span>
            </p>
        </footer>
    )
}
