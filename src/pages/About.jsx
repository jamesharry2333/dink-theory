const STANDARDS = [
    'Single-use needles, opened in front of you.',
    'Hospital-grade barrier setup on every station, every session.',
    'Licensed artists only — no guest chairs, no shortcuts.',
    'Written aftercare, plus a direct line to your artist for two weeks after.',
]

export default function About() {
    return (
        <>
            <section className="section container about-hero">
                <p className="eyebrow">About the studio</p>
                <h1>Small on purpose.</h1>
                <p className="about-hero__lead">
                    D'Ink Theory is a three-chair studio. That's deliberate — every piece that goes
                    out the door has been seen, discussed, and drawn by hand before it's tattooed.
                    We'd rather turn work away than rush it.
                </p>
            </section>

            <section className="section section--surface">
                <div className="container about-split">
                    <div>
                        <p className="eyebrow">The founder</p>
                        <h2>Started at a kitchen table, 2016.</h2>
                        <p>
                            D'Ink Theory began as a single-artist bedroom setup and grew, one referral at
                            a time, into a studio with a waitlist. The name comes from a running joke: every
                            tattoo has a theory behind it before it has a line — why here, why this size,
                            why now. We still ask that question first.
                        </p>
                        <p>
                            Today the studio is run by a small resident team plus guest artists who pass
                            through for short residencies, so the style on the walls keeps shifting without
                            the standards ever dropping.
                        </p>
                    </div>

                    <div className="about-standards">
                        <h3>Standards we don't bend on</h3>
                        <ul>
                            {STANDARDS.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <section className="section container about-visit">
                <p className="eyebrow">Visiting</p>
                <h2 className="section__title">Studio hours</h2>
                <div className="hours-grid">
                    <div className="hours-row"><span>Tuesday – Friday</span><span>11:00 – 19:00</span></div>
                    <div className="hours-row"><span>Saturday</span><span>10:00 – 17:00</span></div>
                    <div className="hours-row"><span>Sunday – Monday</span><span>Closed</span></div>
                </div>
                <p className="about-visit__note">
                    Walk-ins are considered on flash days only — the rest of the week is by appointment,
                    booked from your dashboard once you register.
                </p>
            </section>
        </>
    )
}