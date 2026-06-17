import emailjs from '@emailjs/browser'
import { CLINIC } from './constants'

// ─── EmailJS Configuration ──────────────────────────────────────────────────
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || ''
const EMAILJS_TEMPLATE_CONTACT = import.meta.env.VITE_EMAILJS_TEMPLATE_CONTACT || ''
const EMAILJS_TEMPLATE_BOOKING = import.meta.env.VITE_EMAILJS_TEMPLATE_BOOKING || ''
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || ''

// Doctor's WhatsApp number (digits only)
const DOCTOR_WA_NUMBER = CLINIC.phone.replace(/[^0-9]/g, '')

/**
 * Send email notification to doctor when someone submits the contact form
 */
export const sendContactEmail = async (formData) => {
  try {
    if (!EMAILJS_SERVICE_ID || !EMAILJS_PUBLIC_KEY || !EMAILJS_TEMPLATE_CONTACT) {
      console.warn('⚠️ EmailJS not configured. Skipping email notification.')
      return { success: false, reason: 'not_configured' }
    }

    const templateParams = {
      to_name: 'Dr. Mohammed Irshath',
      to_email: CLINIC.email,
      from_name: formData.name,
      from_email: formData.email,
      from_phone: formData.phone,
      service: formData.service || 'General Inquiry',
      preferred_date: formData.preferredDate || 'Not specified',
      message: formData.message,
      submitted_at: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    }

    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_CONTACT,
      templateParams,
      EMAILJS_PUBLIC_KEY
    )

    console.log('✅ Contact email sent to doctor')
    return { success: true }
  } catch (error) {
    console.error('❌ Failed to send contact email:', error)
    return { success: false, error }
  }
}

/**
 * Send email notification to doctor when someone books an appointment
 */
export const sendBookingEmail = async (formData) => {
  try {
    if (!EMAILJS_SERVICE_ID || !EMAILJS_PUBLIC_KEY || !EMAILJS_TEMPLATE_BOOKING) {
      console.warn('⚠️ EmailJS not configured. Skipping email notification.')
      return { success: false, reason: 'not_configured' }
    }

    const templateParams = {
      to_name: 'Dr. Mohammed Irshath',
      to_email: CLINIC.email,
      patient_name: formData.full_name,
      patient_email: formData.email,
      patient_phone: formData.phone,
      service: formData.service,
      appointment_type: formData.appointment_type,
      appointment_date: formData.appointment_date,
      time_slot: formData.time_slot,
      notes: formData.notes || 'No additional notes',
      submitted_at: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    }

    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_BOOKING,
      templateParams,
      EMAILJS_PUBLIC_KEY
    )

    console.log('✅ Booking email sent to doctor')
    return { success: true }
  } catch (error) {
    console.error('❌ Failed to send booking email:', error)
    return { success: false, error }
  }
}

/**
 * Send WhatsApp notification to doctor with form details
 */
export const sendContactWhatsApp = (formData) => {
  const message = `🔔 *New Contact Form Submission*

👤 *Name:* ${formData.name}
📧 *Email:* ${formData.email}
📞 *Phone:* ${formData.phone}
🏥 *Service:* ${formData.service || 'General Inquiry'}
📅 *Preferred Date:* ${formData.preferredDate || 'Not specified'}

💬 *Message:*
${formData.message}

⏰ *Submitted:* ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}`

  const encodedMsg = encodeURIComponent(message)
  window.open(`https://wa.me/${DOCTOR_WA_NUMBER}?text=${encodedMsg}`, '_blank')
}

/**
 * Send WhatsApp notification to doctor with booking details
 */
export const sendBookingWhatsApp = (formData) => {
  const message = `🔔 *New Appointment Booking*

👤 *Patient:* ${formData.full_name}
📧 *Email:* ${formData.email}
📞 *Phone:* ${formData.phone}
🏥 *Service:* ${formData.service}
📋 *Type:* ${formData.appointment_type}
📅 *Date:* ${formData.appointment_date}
🕐 *Time:* ${formData.time_slot}

📝 *Notes:* ${formData.notes || 'None'}

⏰ *Submitted:* ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}`

  const encodedMsg = encodeURIComponent(message)
  window.open(`https://wa.me/${DOCTOR_WA_NUMBER}?text=${encodedMsg}`, '_blank')
}

/**
 * Send both email and WhatsApp notifications for a contact form
 */
export const notifyDoctorContact = async (formData) => {
  // Send email (async, non-blocking)
  const emailResult = await sendContactEmail(formData)

  // Send WhatsApp message
  sendContactWhatsApp(formData)

  return emailResult
}

/**
 * Send both email and WhatsApp notifications for a booking
 */
export const notifyDoctorBooking = async (formData) => {
  // Send email (async, non-blocking)
  const emailResult = await sendBookingEmail(formData)

  // Send WhatsApp message
  sendBookingWhatsApp(formData)

  return emailResult
}
