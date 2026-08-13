import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { createAppointment } from '../lib/appointments.js'

const SERVICES = ['Fine line', 'Blackwork', 'Script', 'Custom flash', 'Cover-up & rework']
const TIME_SLOTS = ['11:00', '12:30', '14:00', '15:30', '17:00']

function todayISO() {
    const d = new Date()
    return d.toISOString().split('T')[0]
}

export default function Book() {
    const { user } = useAuth()
    const navigate = useNavigate()

    const [form, setForm] = useState({
        service: SERVICES[0],
        date: '',
        time: TIME_SLOTS[0],
        notes: '',
    })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    function handleChange(e) {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
        setError('')
    }

    async function handleSubmit(e) {
        e.preventDefault()

        if (!form.date) {
            setError('Please choose a date.')
            return
        }

        setLoading(true)
        setError('')

        try {
            await createAppointment({
                userId: user.id,
                name: user.user_metadata?.name || 'Client',
                email: user.email,
                service: form.service,
                date: form.date,
                time: form.time,
                notes: form.notes.trim(),
            })

            navigate('/dashboard', {
                replace: true,
                state: { message: 'Booking request sent. We\'ll confirm it shortly.' },
            })
        } catch (err) {
            setError(err.message || 'Something went wrong. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <section className="section container auth-page">
            <div className="auth-card">
                <div className="auth-card__header">
                    <p className="eyebrow">Book a session</p>
                    <h1>Reserve your chair</h1>
                    <p className="auth-card__sub">
                        Bookings are requests until an artist confirms scope and timing with you.
                    </p>
                </div>

                <form className="form" onSubmit={handleSubmit}>
                    {error && <p className="form-error">{error}</p>}

                    <label>
                        Service
                        <select name="service" value={form.service} onChange={handleChange}>
                            {SERVICES.map((s) => (
                                <option key={s} value={s}>{s}</option>
                            ))}
                        </select>
                    </label>

                    <label>
                        Date
                        <input
                            type="date"
                            name="date"
                            value={form.date}
                            onChange={handleChange}
                            min={todayISO()}
                            required
                        />
                    </label>

                    <label>
                        Time
                        <select name="time" value={form.time} onChange={handleChange}>
                            {TIME_SLOTS.map((t) => (
                                <option key={t} value={t}>{t}</option>
                            ))}
                        </select>
                    </label>

                    <label>
                        Notes (optional)
                        <textarea
                            name="notes"
                            value={form.notes}
                            onChange={handleChange}
                            rows={4}
                            placeholder="Placement, rough size, references you have in mind…"
                        />
                    </label>

                    <button type="submit" className="btn btn--primary" disabled={loading}>
                        {loading ? 'Sending…' : 'Request booking'}
                    </button>
                </form>
            </div>
        </section>
    )
}