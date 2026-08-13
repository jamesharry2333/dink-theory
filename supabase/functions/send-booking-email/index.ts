import { serve } from "https://deno.land/std@0.190.0/http/server.ts"
import { SMTPClient } from "https://deno.land/x/denomailer@1.6.0/mod.ts"

const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
}

serve(async (req) => {
    // Browsers send a preflight OPTIONS request before the real POST — handle it first.
    if (req.method === "OPTIONS") {
        return new Response("ok", { headers: corsHeaders })
    }

    try {
        const { name, email, service, date, time, notes } = await req.json()

        if (!name || !email || !service || !date || !time) {
            return new Response(
                JSON.stringify({ error: "Missing required booking fields." }),
                { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
            )
        }

        const gmailUser = Deno.env.get("GMAIL_USER")
        const gmailPassword = Deno.env.get("GMAIL_APP_PASSWORD")
        const studioEmail = Deno.env.get("STUDIO_EMAIL") || gmailUser

        if (!gmailUser || !gmailPassword) {
            throw new Error("GMAIL_USER or GMAIL_APP_PASSWORD secret is not set.")
        }

        const client = new SMTPClient({
            connection: {
                hostname: "smtp.gmail.com",
                port: 465,
                tls: true,
                auth: {
                    username: gmailUser,
                    password: gmailPassword,
                },
            },
        })

        const formattedDate = new Date(date).toLocaleDateString("en-GB", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
        })

        // Notify the studio
        await client.send({
            from: gmailUser,
            to: studioEmail,
            subject: `New booking request — ${service}`,
            content: [
                `New booking request from D'Ink Theory`,
                ``,
                `Name: ${name}`,
                `Email: ${email}`,
                `Service: ${service}`,
                `Date: ${formattedDate}`,
                `Time: ${time}`,
                `Notes: ${notes || "—"}`,
            ].join("\n"),
        })

        // Confirm with the client
        await client.send({
            from: gmailUser,
            to: email,
            subject: "Your D'Ink Theory booking request",
            content: [
                `Hi ${name},`,
                ``,
                `We received your booking request:`,
                ``,
                `Service: ${service}`,
                `Date: ${formattedDate}`,
                `Time: ${time}`,
                ``,
                `An artist will confirm the details with you shortly.`,
                ``,
                `— D'Ink Theory`,
            ].join("\n"),
        })

        await client.close()

        return new Response(JSON.stringify({ success: true }), {
            status: 200,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
        })
    } catch (err) {
        console.error("send-booking-email error:", err)
        return new Response(JSON.stringify({ error: err.message }), {
            status: 500,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
        })
    }
})