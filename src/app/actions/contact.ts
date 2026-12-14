'use server'

import { Resend } from 'resend'

// Where contact form submissions are delivered (comma-separated in CONTACT_TO_EMAIL to override).
const CONTACT_TO_EMAILS = (process.env.CONTACT_TO_EMAIL || 'admin@kusuconsult.com,kusuconsult@gmail.com')
    .split(',')
    .map((address) => address.trim())
    .filter(Boolean)

// Sender address. It must be on a domain verified in Resend. Until kusuconsult.com is
// verified, set CONTACT_FROM_EMAIL to "KusuConsult Website <onboarding@resend.dev>"
// (Resend's test sender, which only delivers to the Resend account owner's email).
const CONTACT_FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || 'KusuConsult Website <noreply@kusuconsult.com>'

function escapeHtml(value: string) {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
}

export async function sendContactEmail(formData: FormData) {
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const subject = String(formData.get('subject') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()

    if (!name || !email || !subject || !message) {
        return { success: false, error: 'All fields are required.' }
    }

    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
        console.error('RESEND_API_KEY is not set; contact form email cannot be sent.')
        if (process.env.NODE_ENV !== 'production') {
            console.log(`[DEV MODE] Simulated email to ${CONTACT_TO_EMAILS.join(', ')}. Subject: ${subject}`)
            return { success: true }
        }
        return { success: false, error: 'Email service is not configured. Please contact us by phone.' }
    }

    try {
        const resend = new Resend(apiKey)
        const { error } = await resend.emails.send({
            from: CONTACT_FROM_EMAIL,
            to: CONTACT_TO_EMAILS,
            replyTo: email,
            subject: `New Contact Form Submission: ${subject}`,
            html: `
                <h2>New Message from KusuConsult Contact Form</h2>
                <p><strong>Name:</strong> ${escapeHtml(name)}</p>
                <p><strong>Email:</strong> ${escapeHtml(email)}</p>
                <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
                <p><strong>Message:</strong></p>
                <p>${escapeHtml(message).replace(/\n/g, '<br/>')}</p>
            `,
        })

        if (error) {
            console.error('Error sending email:', error)
            return { success: false, error: 'Failed to send message. Please try again later.' }
        }

        return { success: true }
    } catch (error) {
        console.error('Submission error:', error)
        return { success: false, error: 'An unexpected error occurred.' }
    }
}
