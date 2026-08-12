import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const [open, setOpen] = useState(false)

    async function handleLogout() {
        await logout()
        setOpen(false)
        navigate('/')
    }

    return (
        <header className="nav">
            <div className="container nav__inner">
                <NavLink to="/" className="nav__brand" onClick={() => setOpen(false)}>
                    <span className="nav__brand-mark">D</span>
                    <span className="nav__brand-text">
                        D'Ink Theory
                    </span>
                </NavLink>

                <button
                    type="button"
                    className="nav__toggle"
                    aria-label="Toggle menu"
                    aria-expanded={open}
                    onClick={() => setOpen((o) => !o)}
                >
                    <span />
                    <span />
                    <span />
                </button>

                <nav className={`nav__links ${open ? 'nav__links--open' : ''}`}>
                    <NavLink to="/" end onClick={() => setOpen(false)}>Home</NavLink>
                    <NavLink to="/about" onClick={() => setOpen(false)}>About</NavLink>

                    {user ? (
                        <>
                            <NavLink to="/dashboard" onClick={() => setOpen(false)}>Dashboard</NavLink>
                            <NavLink to="/book" className="btn btn--primary nav__cta" onClick={() => setOpen(false)}>
                                Book
                            </NavLink>
                            <button type="button" className="btn btn--ghost nav__cta" onClick={handleLogout}>
                                Log out
                            </button>
                        </>
                    ) : (
                        <>
                            <NavLink to="/login" onClick={() => setOpen(false)}>Log in</NavLink>
                            <NavLink to="/register" className="btn btn--primary nav__cta" onClick={() => setOpen(false)}>
                                Register
                            </NavLink>
                        </>
                    )}
                </nav>
            </div>
        </header>
    )
}