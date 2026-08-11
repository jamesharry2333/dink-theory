export default function Footer() {
    return (
        <footer className="footer">
            <div className="container footer__inner">
                <div>
                    <p className="footer__brand">D'Ink Theory</p>
                    <p className="footer__tag">One line, considered. Est. tattoo studio.</p>
                </div>
                <div className="footer__meta">
                    <p>Lagos, Nigeria — by appointment</p>
                    <p>&copy; {new Date().getFullYear()} D'Ink Theory. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}