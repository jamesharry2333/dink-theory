import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { getUserAppointments, cancelAppointment } from '../lib/appointments.js'

const STATUS_CLASS = {
    Confirmed: 'badge--green',
    Pending: 'badge--amber',
    Completed: 'badge--muted',
    Cancelled: 'badge--muted',
}

export default function Dashboard() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()

    const [activeTab, setActiveTab] = useState('upcoming')
    const [appointments, setAppointments] = useState([])
    const [apptLoading, setApptLoading] = useState(true)
    const [apptError, setApptError] = useState('')
    const [cancellingId, setCancellingId] = useState(null)

    useEffect(() => {
        if (user) fetchAppointments()
    }, [user])

    async function fetchAppointments() {
        setApptLoading(true)
        setApptError('')
        try {
            const data = await getUserAppointments(user.id)
            setAppointments(data)
        } catch (err) {
            setApptError(err.message || 'Could not load your bookings.')
        } finally {
            setApptLoading(false)
        }
    }

    async function handleCancel(id) {
        setCancellingId(id)
        try {
            await cancelAppointment(id)
            setAppointments((prev) =>
                prev.map((a) => (a.id === id ? { ...a, status: 'Cancelled' } : a))
            )
        } catch (err) {
            setApptError(err.message || 'Could not cancel that booking.')
        } finally {
            setCancellingId(null)
        }
    }

    async function handleLogout() {
        await logout()
        navigate('/')
    }

    const upcoming = appointments.filter((a) => ['Pending', 'Confirmed'].includes(a.status))
    const past = appointments.filter((a) => ['Completed', 'Cancelled'].includes(a.status))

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

                <nav className="dash-nav">
                    {['upcoming', 'history', 'profile'].map((tab) => (
                        <button
                            key={tab}
                            type="button"
                            className={`dash-nav__link ${activeTab === tab ? 'dash-nav__link--active' : ''}`}
                            onClick={() => setActiveTab(tab)}
                        >
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                    ))}
                </nav>

                <button type="button" className="btn btn--ghost dash-logout" onClick={handleLogout}>
                    Log out
                </button>
            </aside>

            <div className="dash-main">
                {location.state?.message && (
                    <p className="form-success" style={{ marginBottom: '1.5rem' }}>
                        {location.state.message}
                    </p>
                )}
                {apptError && <p className="form-error" style={{ marginBottom: '1.5rem' }}>{apptError}</p>}

                {activeTab === 'upcoming' && (
                    <>
                        <div className="dash-main__header">
                            <div>
                                <p className="eyebrow">Dashboard</p>
                                <h2>Upcoming appointments</h2>
                            </div>
                            <Link to="/book" className="btn btn--primary">Book a session</Link>
                        </div>

                        {apptLoading ? (
                            <div className="dash-empty"><p>Loading appointments…</p></div>
                        ) : upcoming.length === 0 ? (
                            <div className="dash-empty">
                                <p>No upcoming appointments yet.</p>
                                <Link to="/book" className="btn btn--ghost" style={{ marginTop: '1rem' }}>
                                    Book your first session
                                </Link>
                            </div>
                        ) : (
                            <div className="booking-list">
                                {upcoming.map((appt) => (
                                    <AppointmentCard
                                        key={appt.id}
                                        appt={appt}
                                        onCancel={handleCancel}
                                        cancelling={cancellingId === appt.id}
                                    />
                                ))}
                            </div>
                        )}
                    </>
                )}

                {activeTab === 'history' && (
                    <>
                        <div className="dash-main__header">
                            <div>
                                <p className="eyebrow">Dashboard</p>
                                <h2>Visit history</h2>
                            </div>
                        </div>

                        {apptLoading ? (
                            <div className="dash-empty"><p>Loading history…</p></div>
                        ) : past.length === 0 ? (
                            <div className="dash-empty"><p>No past visits recorded yet.</p></div>
                        ) : (
                            <div className="booking-list">
                                {past.map((appt) => (
                                    <AppointmentCard key={appt.id} appt={appt} muted />
                                ))}
                            </div>
                        )}
                    </>
                )}

                {activeTab === 'profile' && (
                    <>
                        <div className="dash-main__header">
                            <div>
                                <p className="eyebrow">Dashboard</p>
                                <h2>Your profile</h2>
                            </div>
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
                                            day: 'numeric', month: 'long', year: 'numeric',
                                        })}
                                    </span>
                                </div>
                            )}
                            <div className="profile-field">
                                <span className="profile-field__label">Total visits</span>
                                <span className="profile-field__value">
                                    {past.filter((a) => a.status === 'Completed').length} completed
                                </span>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </section>
    )
}

function AppointmentCard({ appt, muted = false, onCancel, cancelling }) {
    const dateObj = new Date(appt.appointment_date)
    const day = dateObj.getDate()
    const month = dateObj.toLocaleDateString('en-GB', { month: 'short' })
    const canCancel = onCancel && ['Pending', 'Confirmed'].includes(appt.status)

    return (
        <div className={`booking-card ${muted ? 'booking-card--muted' : ''}`}>
            <div className="booking-card__date-block">
                <span className="booking-card__day">{day}</span>
                <span className="booking-card__month">{month}</span>
            </div>
            <div className="booking-card__body">
                <p className="booking-card__type">{appt.service}</p>
                <p className="booking-card__time">{appt.appointment_time}</p>
                {appt.notes && <p className="booking-card__notes">{appt.notes}</p>}
            </div>
            <div className="booking-card__side">
                <span className={`badge ${STATUS_CLASS[appt.status] || 'badge--muted'}`}>{appt.status}</span>
                {canCancel && (
                    <button
                        type="button"
                        className="booking-card__cancel"
                        onClick={() => onCancel(appt.id)}
                        disabled={cancelling}
                    >
                        {cancelling ? 'Cancelling…' : 'Cancel'}
                    </button>
                )}
            </div>
        </div>
    )
}