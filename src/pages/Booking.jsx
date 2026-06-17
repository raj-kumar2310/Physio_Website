import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import toast from 'react-hot-toast'
import Button from '../components/ui/Button'
import { SERVICES, TIME_SLOTS, APPOINTMENT_TYPES } from '../utils/constants'
import { useAppointments } from '../hooks/useAppointments'
import SEO from '../components/common/SEO'

import { FaCalendarAlt, FaClock, FaCheckCircle } from 'react-icons/fa'

const schema = z.object({
  full_name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Enter a valid phone number'),
  service: z.string().min(1, 'Please select a service'),
  appointment_type: z.string().min(1, 'Please select appointment type'),
  appointment_date: z.string().min(1, 'Please select a date'),
  time_slot: z.string().min(1, 'Please select a time slot'),
  notes: z.string().optional(),
})

const steps = ['Personal Info', 'Service & Type', 'Date & Time', 'Confirm']

const Booking = () => {
  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const { createAppointment } = useAppointments()

  const { register, handleSubmit, watch, trigger, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  })

  const formData = watch()

  const nextStep = async () => {
    const fields = [
      ['full_name', 'email', 'phone'],
      ['service', 'appointment_type'],
      ['appointment_date', 'time_slot'],
    ][step]

    const valid = await trigger(fields)
    if (valid) setStep((s) => Math.min(s + 1, steps.length - 1))
  }

  const onSubmit = async (data) => {
    const result = await createAppointment(data)
    if (result.success) {
      setSubmitted(true)
    }
  }

  // Get tomorrow as min date
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const minDate = tomorrow.toISOString().split('T')[0]

  if (submitted) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-3xl shadow-clinic p-12 text-center max-w-md w-full"
        >
          <div className="w-20 h-20 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaCheckCircle className="w-10 h-10 text-primary-500" />
          </div>
          <h2 className="text-2xl font-bold text-neutral-800 mb-3">Booking Confirmed!</h2>
          <p className="text-neutral-600 mb-6">
            Thank you, <strong>{formData.full_name}</strong>! We'll send a confirmation to{' '}
            <strong>{formData.email}</strong> shortly.
          </p>
          <div className="bg-primary-50 rounded-2xl p-4 text-left space-y-2 mb-6">
            <p className="text-sm text-neutral-600"><span className="font-medium">Service:</span> {formData.service}</p>
            <p className="text-sm text-neutral-600"><span className="font-medium">Date:</span> {formData.appointment_date}</p>
            <p className="text-sm text-neutral-600"><span className="font-medium">Time:</span> {formData.time_slot}</p>
          </div>
          <Button variant="primary" className="w-full justify-center" onClick={() => { setSubmitted(false); setStep(0) }}>
            Book Another
          </Button>
        </motion.div>
      </div>
    )
  }

  return (
    <main className="flex-1">
      <SEO
        title="Book Appointment - Online Physiotherapy Booking"
        description="Book your physical therapy or rehab appointment online at Regain Wellness in Coimbatore. Fast, free consultation and personalized assessment scheduler."
        keywords="book physiotherapist coimbatore, physiotherapy appointment online, coimbatore clinic booking, regain wellness schedule appointment"
        ogImage="/logo.svg"
      />


      {/* Header */}
      <section className="bg-gradient-to-br from-primary-800 to-primary-600 py-16 text-center">
        <div className="container-max">
          <h1 className="text-4xl font-bold text-white mb-3">Book an Appointment</h1>
          <p className="text-white/80 text-lg">Simple, fast, and hassle-free scheduling</p>
        </div>
      </section>

      <section className="section-padding bg-neutral-50">
        <div className="container-max max-w-2xl">

          {/* Progress Steps */}
          <div className="flex items-center mb-10">
            {steps.map((label, i) => (
              <div key={label} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                    i <= step ? 'bg-primary-500 text-white' : 'bg-neutral-200 text-neutral-400'
                  }`}>
                    {i < step ? '✓' : i + 1}
                  </div>
                  <span className={`text-xs mt-1 hidden sm:block ${i <= step ? 'text-primary-600 font-medium' : 'text-neutral-400'}`}>
                    {label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`flex-1 h-1 mx-2 rounded-full transition-all duration-300 ${i < step ? 'bg-primary-500' : 'bg-neutral-200'}`} />
                )}
              </div>
            ))}
          </div>

          {/* Form Card */}
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white rounded-3xl shadow-clinic p-8"
          >
            <form onSubmit={handleSubmit(onSubmit)} noValidate>

              {/* Step 0: Personal Info */}
              {step === 0 && (
                <div className="space-y-5">
                  <h2 className="text-xl font-bold text-neutral-800 mb-6">Personal Information</h2>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Full Name *</label>
                    <input {...register('full_name')} id="booking-name" placeholder="Your full name" className="input-field" />
                    {errors.full_name && <p className="text-red-500 text-xs mt-1">{errors.full_name.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Email *</label>
                    <input {...register('email')} id="booking-email" type="email" placeholder="you@example.com" className="input-field" />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Phone *</label>
                    <input {...register('phone')} id="booking-phone" placeholder="+91 98765 43210" className="input-field" />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Additional Notes</label>
                    <textarea {...register('notes')} id="booking-notes" rows={3} placeholder="Describe your condition briefly..." className="input-field resize-none" />
                  </div>
                </div>
              )}

              {/* Step 1: Service */}
              {step === 1 && (
                <div className="space-y-5">
                  <h2 className="text-xl font-bold text-neutral-800 mb-6">Select Service</h2>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Service *</label>
                    <select {...register('service')} id="booking-service" className="input-field">
                      <option value="">Select a service...</option>
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>{s.title}</option>
                      ))}
                    </select>
                    {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Appointment Type *</label>
                    <select {...register('appointment_type')} id="booking-type" className="input-field">
                      <option value="">Select type...</option>
                      {APPOINTMENT_TYPES.map((t) => (
                        <option key={t.value} value={t.value}>{t.label}</option>
                      ))}
                    </select>
                    {errors.appointment_type && <p className="text-red-500 text-xs mt-1">{errors.appointment_type.message}</p>}
                  </div>
                </div>
              )}

              {/* Step 2: Date & Time */}
              {step === 2 && (
                <div className="space-y-5">
                  <h2 className="text-xl font-bold text-neutral-800 mb-6">Select Date & Time</h2>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">
                      <FaCalendarAlt className="inline mr-1.5 text-primary-500" />
                      Preferred Date *
                    </label>
                    <input
                      {...register('appointment_date')}
                      id="booking-date"
                      type="date"
                      min={minDate}
                      className="input-field"
                    />
                    {errors.appointment_date && <p className="text-red-500 text-xs mt-1">{errors.appointment_date.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-3">
                      <FaClock className="inline mr-1.5 text-primary-500" />
                      Preferred Time *
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <label key={slot} className="cursor-pointer">
                          <input {...register('time_slot')} type="radio" value={slot} className="sr-only peer" />
                          <div className="text-center py-2.5 px-1 rounded-xl border-2 border-neutral-200 text-sm font-medium
                            text-neutral-600 transition-all duration-150
                            peer-checked:border-primary-500 peer-checked:bg-primary-50 peer-checked:text-primary-600
                            hover:border-primary-300">
                            {slot}
                          </div>
                        </label>
                      ))}
                    </div>
                    {errors.time_slot && <p className="text-red-500 text-xs mt-1">{errors.time_slot.message}</p>}
                  </div>
                </div>
              )}

              {/* Step 3: Confirm */}
              {step === 3 && (
                <div>
                  <h2 className="text-xl font-bold text-neutral-800 mb-6">Confirm Booking</h2>
                  <div className="bg-primary-50 rounded-2xl p-6 space-y-3 mb-6">
                    {[
                      { label: 'Name', val: formData.full_name },
                      { label: 'Email', val: formData.email },
                      { label: 'Phone', val: formData.phone },
                      { label: 'Service', val: formData.service },
                      { label: 'Type', val: formData.appointment_type },
                      { label: 'Date', val: formData.appointment_date },
                      { label: 'Time', val: formData.time_slot },
                    ].map(({ label, val }) => val && (
                      <div key={label} className="flex justify-between text-sm">
                        <span className="text-neutral-500 font-medium">{label}</span>
                        <span className="text-neutral-800 font-semibold">{val}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-neutral-500 text-sm mb-6">
                    By confirming, you agree to our cancellation policy. We'll send a reminder 24h before.
                  </p>
                </div>
              )}

              {/* Navigation */}
              <div className="flex gap-3 mt-8">
                {step > 0 && (
                  <Button type="button" variant="outline" size="lg" onClick={() => setStep(s => s - 1)} className="flex-1 justify-center">
                    Back
                  </Button>
                )}
                {step < steps.length - 1 ? (
                  <Button type="button" variant="primary" size="lg" onClick={nextStep} className="flex-1 justify-center">
                    Continue
                  </Button>
                ) : (
                  <Button type="submit" variant="secondary" size="lg" className="flex-1 justify-center">
                    Confirm Appointment
                  </Button>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

export default Booking
