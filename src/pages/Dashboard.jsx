import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Dashboard() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    async function handleLogout() {
        await logout()
        navigate('/')
    }

    const name = user?.user_metadata?.name || 'there'
    const email = user?.email || ''
    const joinedAt = user?.created_at

    const initials = name
        .split(' ')
        .filter(Boolean)
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2) || 'D'

    return (
        <section className="section container dashboard">
            <aside className="dash-sidebar">
                <div className="dash-avatar">{initials}</div>
                <h2 className="dash-name">{name}</h2>
                <p className="dash-email">{email}</p>
                {joinedAt && (
                    <p className="dash-joined">
                        Member since{' '}
                        {new Date(joinedAt).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
                    </p>
                )}
                <button type="button" className="btn btn--ghost dash-logout" onClick={handleLogout}>
                    Log out
                </button>
            </aside>

            <div className="dash-main">
                <div className="dash-main__header">
                    <div>
                        <p className="eyebrow">Dashboard</p>
                        <h2>Welcome back, {name.split(' ')[0]}.</h2>
                    </div>
                </div>

                <div className="dash-empty">
                    <p>No sessions on the books yet.</p>
                    <p className="dash-empty__sub">
                        Reach out to the studio to talk placement and get on the calendar.
                    </p>
                    <Link to="/about" className="btn btn--primary" style={{ marginTop: '1rem' }}>
                        View studio hours
                    </Link>
                </div>

                <div className="profile-grid">
                    <div className="profile-field">
                        <span className="profile-field__label">Name</span>
                        <span className="profile-field__value">{name}</span>
                    </div>
                    <div className="profile-field">
                        <span className="profile-field__label">Email</span>
                        <span className="profile-field__value">{email}</span>
                    </div>
                    {joinedAt && (
                        <div className="profile-field">
                            <span className="profile-field__label">Member since</span>
                            <span className="profile-field__value">
                                {new Date(joinedAt).toLocaleDateString('en-GB', {
                                    day: 'numeric',
                                    month: 'long',
                                    year: 'numeric',
                                })}
                            </span>
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}