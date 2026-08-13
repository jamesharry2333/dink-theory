import { supabase } from './supabase.js'

export async function getUserAppointments(userId) {
    const { data, error } = await supabase
        .from('appointments')
        .select('*')
        .eq('user_id', userId)
        .order('appointment_date', { ascending: true })

    if (error) throw error
    return data || []
}

export async function createAppointment({ userId, name, email, service, date, time, notes }) {
    const { data, error } = await supabase
        .from('appointments')
        .insert({
            user_id: userId,
            service,
            appointment_date: date,
            appointment_time: time,
            notes: notes || null,
        })
        .select()
        .single()

    if (error) throw error

    // Fire the confirmation email, but never let an email failure block the booking itself.
    try {
        await supabase.functions.invoke('send-booking-email', {
            body: { name, email, service, date, time, notes },
        })
    } catch (emailErr) {
        console.error('Booking email failed to send:', emailErr)
    }

    return data
}

export async function cancelAppointment(id) {
    const { data, error } = await supabase
        .from('appointments')
        .update({ status: 'Cancelled' })
        .eq('id', id)
        .select()
        .single()

    if (error) throw error
    return data
}