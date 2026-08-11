import { Link } from 'react-router-dom'

const PROCESS = [
    { mark: 'Consult', text: 'We talk placement, scale, and what the piece needs to say before a needle comes out.' },
    { mark: 'Draw', text: 'A stencil is drawn for your skin specifically — not resized from someone else\'s.' },
    { mark: 'Tattoo', text: 'Sessions are booked with room to breathe, so the line stays steady from start to finish.' },
    { mark: 'Heal', text: 'You leave with written aftercare and a direct line to your artist while it settles.' },
]

const STYLES = [
    { name: 'Fine line', desc: 'Single-needle detail for botanical, script, and portrait work that rewards a closer look.' },
    { name: 'Blackwork', desc: 'Bold saturated fields and geometric structure built to hold up for decades.' },
    { name: 'Custom flash', desc: 'One-off designs drawn for the day, first come, first inked.' },
    { name: 'Cover-up & rework', desc: 'Reworking old pieces into something you\'ll actually want to keep.' },
]

export default function Home() {
    return (
        <>
            <section className="hero">
                <div className="container hero__inner">
                    <div className="hero__copy">
                        <p className="eyebrow">D'Ink Theory — Lagos, by appointment</p>
                        <h1>Every line earns its place.</h1>
                        <p className="hero__sub">
                            A small studio built around one idea: a tattoo is a decision, not an impulse.
                            We plan the piece with you, draw it for your skin, and put it down in one
                            confident line.
                        </p>
                        <div className="hero__actions">
                            <Link to="/register" className="btn btn--primary">Create an account</Link>
                            <Link to="/about" className="btn btn--ghost">Meet the studio</Link>
                        </div>
                    </div>

                    <div className="hero__mark" aria-hidden="true">
                        <svg viewBox="0 0 320 320" className="stipple-art">
                            <circle cx="160" cy="160" r="118" className="stipple-art__ring" />
                            <path
                                d="M70 190 C 110 90, 210 90, 250 190 S 210 290, 160 250 S 100 210, 70 190"
                                className="stipple-art__line"
                            />
                            <circle cx="70" cy="190" r="3.5" className="stipple-art__dot" />
                            <circle cx="250" cy="190" r="3.5" className="stipple-art__dot" />
                        </svg>
                    </div>
                </div>
            </section>

            <section className="section container">
                <p className="eyebrow">How a session runs</p>
                <h2 className="section__title">From first sketch to healed skin</h2>

                <div className="process">
                    {PROCESS.map((step, i) => (
                        <div className="process__step" key={step.mark}>
                            <span className="process__index">{String(i + 1).padStart(2, '0')}</span>
                            <h3>{step.mark}</h3>
                            <p>{step.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="section section--surface">
                <div className="container">
                    <p className="eyebrow">What we tattoo</p>
                    <h2 className="section__title">Four ways of putting ink down</h2>

                    <div className="styles-grid">
                        {STYLES.map((s) => (
                            <div className="style-card" key={s.name}>
                                <h3>{s.name}</h3>
                                <p>{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section container quote-block">
                <p className="quote-block__mark" aria-hidden="true">"</p>
                <p className="quote-block__text">
                    I sent three reference photos and a rough idea. What I left with was better than
                    anything I could have described.
                </p>
                <p className="quote-block__attrib">— a client, healed piece</p>
            </section>

            <section className="cta-band">
                <div className="container cta-band__inner">
                    <div>
                        <p className="eyebrow eyebrow--light">Ready when you are</p>
                        <h2>Register to start a consult.</h2>
                    </div>
                    <Link to="/register" className="btn btn--primary">Get started</Link>
                </div>
            </section>
        </>
    )
}