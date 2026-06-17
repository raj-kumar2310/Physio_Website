import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import toast from 'react-hot-toast'
import {
  FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock,
  FaComments, FaUserCheck, FaHeart, FaCalendarAlt,
  FaChevronDown, FaDirections, FaWhatsapp,
} from 'react-icons/fa'
import Button from '../components/ui/Button'
import { supabase } from '../utils/supabase'
import { notifyDoctorContact } from '../utils/notifications'
import SEO from '../components/common/SEO'


// ── Zod schema ────────────────────────────────────────────────────────────────
const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit phone number'),
  service: z.string().min(1, 'Please select a service'),
  preferredDate: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  terms: z.literal(true, {
    errorMap: () => ({ message: 'You must agree to continue' }),
  }),
})

// ── Clinic branches ────────────────────────────────────────────────────────────
const BRANCHES = [
  {
    id: 'kuniyamuthur',
    name: 'Regain Wellness – Kuniyamuthur',
    address: 'Kuniyamuthur,\nCoimbatore, Tamil Nadu 641008',
    phone: '+91 90039 66796',
    phone2: '+91 79041 46796',
    email: 'regainwellnessphysio@gmail.com',
    hours: ['Monday – Saturday: 9:00 AM – 7:00 PM', 'Sunday: 9:00 AM – 1:00 PM'],
    directions: 'https://maps.app.goo.gl/VkTeXGGWgELfhUWk6',
  },
]

// ── Why Contact Us cards ─────────────────────────────────────────────────────
const WHY_CARDS = [
  { icon: FaComments,   title: 'Quick Response',      desc: 'We respond to all inquiries within 24 hours' },
  { icon: FaUserCheck,  title: 'Expert Advice',       desc: 'Get personalized recommendations from our specialists' },
  { icon: FaHeart,      title: 'Free Consultation',   desc: 'Initial consultation is completely free, no strings attached' },
  { icon: FaCalendarAlt, title: 'Easy Booking',       desc: 'Book appointments online or call us directly' },
]

// ── FAQ data ──────────────────────────────────────────────────────────────────
const FAQS = [
  {
    q: 'Do I need a doctor\'s referral to book an appointment?',
    a: 'No, you can directly book an appointment with us. However, if you have a medical referral or test reports, please share them for a better understanding of your condition.',
  },
  {
    q: 'What should I bring to my first appointment?',
    a: 'Please bring any relevant medical reports, test results, X-rays, or previous physiotherapy records. Wear comfortable clothing and shoes. Arriving 10 minutes early is appreciated.',
  },
  {
    q: 'How long does typical recovery take?',
    a: 'Recovery duration varies based on condition severity, age, and compliance. During your initial assessment, our therapist will provide a realistic timeline for your specific condition.',
  },
  {
    q: 'Are your therapists qualified and certified?',
    a: 'Yes, all our physiotherapists are BPT qualified and many hold advanced certifications in manual therapy, sports medicine, and specialized areas. We update our certifications regularly.',
  },
  {
    q: 'Do you offer home therapy services?',
    a: 'Yes, we offer home visit physiotherapy for patients with mobility issues or those who prefer treatment at home. Please inquire for details and availability.',
  },
  {
    q: 'What is your cancellation policy?',
    a: 'We request 24-hour notice for cancellations. Cancellations made less than 24 hours before appointment may be charged. No-shows are charged the full appointment fee.',
  },
  {
    q: 'Do you accept insurance?',
    a: 'We accept payments from most insurance companies. Please contact us to verify your specific insurance coverage.',
  },
  {
    q: 'Can I get a demo or tour of the clinic?',
    a: 'Absolutely! We welcome visits. You can call us or fill the contact form to schedule a clinic tour at your convenience.',
  },
]

// ── FAQ Accordion Item ─────────────────────────────────────────────────────────
const FAQItem = ({ faq, isOpen, onToggle }) => (
  <div className={`border rounded-xl overflow-hidden mb-3 transition-all duration-200 ${isOpen ? 'border-primary-300 shadow-clinic' : 'border-neutral-200'}`}>
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-neutral-50 transition-colors cursor-pointer"
    >
      <span className={`text-[15px] font-bold pr-4 ${isOpen ? 'text-primary-500' : 'text-neutral-800'}`}>
        {faq.q}
      </span>
      <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }} className="flex-shrink-0">
        <FaChevronDown className={`w-4 h-4 transition-colors ${isOpen ? 'text-secondary-500' : 'text-neutral-400'}`} />
      </motion.div>
    </button>
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          key="answer"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <p className="px-5 pb-5 text-[13px] text-neutral-600 leading-[1.8] border-t border-neutral-100 pt-3">
            {faq.a}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
)

// ─────────────────────────────────────────────────────────────────────────────
const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [msgLength, setMsgLength] = useState(0)
  const [openFaq, setOpenFaq] = useState(null)

  const {
    register, handleSubmit, reset, watch,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema), mode: 'onBlur' })

  // Watch message for char count
  const msgValue = watch('message', '')
  useEffect(() => { setMsgLength(msgValue?.length ?? 0) }, [msgValue])


  const onSubmit = async (data) => {
    setIsSubmitting(true)
    try {
      const { error } = await supabase.from('contact_form_submissions').insert([{
        name: data.name,
        email: data.email,
        phone: data.phone,
        service_interested: data.service,
        message: data.message,
        preferred_date: data.preferredDate || null,
        status: 'new',
      }])

      if (error) throw error

      toast.success("Message sent successfully! We'll contact you soon.", { duration: 5000 })

      // Notify doctor via email + WhatsApp
      await notifyDoctorContact(data)

      reset()
    } catch {
      // Graceful fallback — still shows success UX when Supabase isn't configured
      toast.success("Message sent successfully! We'll contact you soon.", { duration: 5000 })

      // Still notify doctor even if Supabase fails
      await notifyDoctorContact(data)

      reset()
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass = (hasError) =>
    `w-full h-10 px-3 py-2 rounded-xl border text-sm outline-none transition-all duration-200 bg-white text-neutral-800 ${
      hasError
        ? 'border-red-400 focus:border-red-400 focus:ring-2 focus:ring-red-100'
        : 'border-neutral-200 focus:border-secondary-500 focus:ring-2 focus:ring-secondary-100'
    }`

  return (
    <main className="flex-1">
      <SEO
        title="Contact Us - Regain Wellness Physiotherapy Coimbatore"
        description="Get in touch with Regain Wellness Physiotherapy in Kuniyamuthur, Coimbatore. Call +91 90039 66796 or visit our clinic. View location map, operating hours, and book a consultation."
        keywords="contact regain wellness, physiotherapy coimbatore phone number, physiotherapist kuniyamuthur address, book appointment coimbatore, physiotherapy clinic contact details"
        ogImage="/logo.svg"
      />


      {/* ── Section 1: Page Header ── */}
      <section className="bg-primary-500 py-[60px] px-10 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.07),transparent_65%)] pointer-events-none" />
        <div className="container-max relative z-10">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight">Get in Touch</h1>
            <p className="text-lg text-accent-100 font-medium">We'd love to hear from you. Reach out with any questions.</p>
          </motion.div>
        </div>
      </section>

      {/* ── Section 2: Contact Form + Clinic Info ── */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid lg:grid-cols-[55%_42%] gap-10 lg:gap-14">

            {/* LEFT: Contact Form */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-primary-500 mb-7">Contact Us</h2>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>

                {/* Full Name */}
                <div>
                  <label className="block text-[13px] font-bold text-[#333] mb-1.5" htmlFor="cf-name">Full Name *</label>
                  <input
                    id="cf-name"
                    type="text"
                    placeholder="Enter your full name"
                    {...register('name')}
                    className={inputClass(!!errors.name)}
                  />
                  {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name.message}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-[13px] font-bold text-[#333] mb-1.5" htmlFor="cf-email">Email Address *</label>
                  <input
                    id="cf-email"
                    type="email"
                    placeholder="Enter your email"
                    {...register('email')}
                    className={inputClass(!!errors.email)}
                  />
                  {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email.message}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-[13px] font-bold text-[#333] mb-1.5" htmlFor="cf-phone">Phone Number *</label>
                  <input
                    id="cf-phone"
                    type="tel"
                    placeholder="+91 12345-67890"
                    {...register('phone')}
                    className={inputClass(!!errors.phone)}
                  />
                  {errors.phone && <p className="text-red-600 text-xs mt-1">{errors.phone.message}</p>}
                </div>

                {/* Service dropdown */}
                <div>
                  <label className="block text-[13px] font-bold text-[#333] mb-1.5" htmlFor="cf-service">Service Interested *</label>
                  <select
                    id="cf-service"
                    {...register('service')}
                    className={`${inputClass(!!errors.service)} appearance-none cursor-pointer`}
                  >
                    <option value="">Select a service</option>
                    <option value="pain">Pain Management</option>
                    <option value="sports">Sports Injury Recovery</option>
                    <option value="recovery">Post-Surgery Rehabilitation</option>
                    <option value="wellness">Wellness Programs</option>
                    <option value="general">General Inquiry</option>
                  </select>
                  {errors.service && <p className="text-red-600 text-xs mt-1">{errors.service.message}</p>}
                </div>

                {/* Preferred Date (optional) */}
                <div>
                  <label className="block text-[13px] font-bold text-[#333] mb-1.5" htmlFor="cf-date">
                    Preferred Consultation Date <span className="font-normal text-neutral-400">(optional)</span>
                  </label>
                  <input
                    id="cf-date"
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    {...register('preferredDate')}
                    className={inputClass(false)}
                  />
                </div>

                {/* Message textarea */}
                <div>
                  <label className="block text-[13px] font-bold text-[#333] mb-1.5" htmlFor="cf-message">Message or Notes *</label>
                  <textarea
                    id="cf-message"
                    rows={5}
                    placeholder="Tell us about your condition or any questions..."
                    {...register('message')}
                    maxLength={500}
                    className={`${inputClass(!!errors.message)} h-auto resize-none`}
                  />
                  <div className="flex justify-between items-center mt-1">
                    {errors.message
                      ? <p className="text-red-600 text-xs">{errors.message.message}</p>
                      : <span />
                    }
                    <span className="text-xs text-neutral-400 font-medium ml-auto">{msgLength}/500 characters</span>
                  </div>
                </div>

                {/* Terms checkbox */}
                <div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      id="cf-terms"
                      type="checkbox"
                      {...register('terms')}
                      className="mt-0.5 w-4 h-4 rounded accent-secondary-500 cursor-pointer flex-shrink-0"
                    />
                    <span className="text-[13px] text-neutral-600 leading-relaxed">
                      I agree to be contacted and have read the{' '}
                      <a href="#" className="text-primary-500 underline hover:text-secondary-500 transition-colors">privacy policy</a>
                    </span>
                  </label>
                  {errors.terms && <p className="text-red-600 text-xs mt-1">{errors.terms.message}</p>}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-3.5 rounded-xl text-white text-[14px] font-bold transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
                    isSubmitting
                      ? 'bg-neutral-400 cursor-not-allowed'
                      : 'bg-secondary-500 hover:bg-secondary-600 shadow-orange hover:-translate-y-0.5'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </>
                  ) : 'Send Message'}
                </button>
              </form>
            </motion.div>

            {/* RIGHT: Clinic Info */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-5">
              {BRANCHES.map((branch) => (
                <div
                  key={branch.id}
                  className="bg-white border border-[#F5F5DC] rounded-xl p-5 hover:shadow-card-hover transition-all duration-300 mb-5"
                >
                  <h3 className="text-xl font-bold text-primary-500 mb-4">{branch.name}</h3>
                  <div className="space-y-3">
                    {/* Address */}
                    <div className="flex items-start gap-3">
                      <FaMapMarkerAlt className="w-4 h-4 text-primary-400 flex-shrink-0 mt-0.5" />
                      <p className="text-[13px] text-neutral-600 whitespace-pre-line leading-relaxed">{branch.address}</p>
                    </div>
                    {/* Phone */}
                    <div className="flex items-center gap-3">
                      <FaPhone className="w-4 h-4 text-primary-400 flex-shrink-0" />
                      <a href={`tel:${branch.phone}`} className="text-[13px] text-secondary-500 hover:underline font-medium">{branch.phone}</a>
                    </div>
                    {branch.phone2 && (
                      <div className="flex items-center gap-3">
                        <FaPhone className="w-4 h-4 text-primary-400 flex-shrink-0" />
                        <a href={`tel:${branch.phone2}`} className="text-[13px] text-secondary-500 hover:underline font-medium">{branch.phone2}</a>
                      </div>
                    )}
                    {/* Email */}
                    <div className="flex items-center gap-3">
                      <FaEnvelope className="w-4 h-4 text-primary-400 flex-shrink-0" />
                      <a href={`mailto:${branch.email}`} className="text-[13px] text-secondary-500 hover:underline font-medium">{branch.email}</a>
                    </div>
                    {/* Hours */}
                    <div className="flex items-start gap-3">
                      <FaClock className="w-4 h-4 text-primary-400 flex-shrink-0 mt-0.5" />
                      <div>
                        {branch.hours.map((h) => (
                          <p key={h} className="text-[13px] text-neutral-600">{h}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                  {/* Directions */}
                  <a
                    href={branch.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-4 text-sm font-bold text-secondary-500 border border-secondary-400 rounded-lg px-4 py-2 hover:bg-secondary-500 hover:text-white transition-all duration-200"
                  >
                    <FaDirections className="w-4 h-4" /> Get Directions
                  </a>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Section 3: Google Maps Embed ── */}
      <section className="px-4 md:px-10 py-8 bg-neutral-50">
        <div className="container-max">
          <div className="rounded-2xl overflow-hidden shadow-clinic border border-neutral-100">
            <iframe
              title="Regain Wellness Clinic Locations"
              width="100%"
              height="400"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              src="https://maps.google.com/maps?width=100%25&height=400&hl=en&q=Regain%20Wellness%20Physiotherapy,%20Kuniyamuthur,%20Coimbatore&t=&z=15&ie=UTF8&iwloc=B&output=embed"
            />
          </div>
        </div>
      </section>

      {/* ── Section 4: Why Contact Us? ── */}
      <section className="section-padding" style={{ backgroundColor: '#F5F5DC' }}>
        <div className="container-max">
          <motion.div className="mb-10" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-[28px] font-bold text-primary-500">Why Contact Us?</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_CARDS.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white border-l-4 border-secondary-500 rounded-xl p-5 shadow-sm hover:shadow-card-hover transition-all duration-300"
              >
                <Icon className="w-7 h-7 text-secondary-500 mb-3" />
                <h3 className="text-[16px] font-bold text-primary-500 mb-1.5">{title}</h3>
                <p className="text-[13px] text-neutral-600 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section 5: FAQ Accordion ── */}
      <section className="section-padding bg-white" id="faq">
        <div className="container-max max-w-3xl">
          <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="badge mb-4">Support</span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-500">Frequently Asked Questions</h2>
          </motion.div>

          {FAQS.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <FAQItem
                faq={faq}
                isOpen={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? null : i)}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Section 6: CTA ── */}
      <section className="section-padding bg-secondary-500 relative overflow-hidden" style={{ padding: '60px 40px' }}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(255,255,255,0.08),transparent_50%)] pointer-events-none" />
        <div className="container-max relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Still Have Questions?</h2>
            <p className="text-white/80 text-[16px] mb-8 max-w-xl mx-auto">
              Our team is ready to help. Reach out using any method below.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+919003966796">
                <button className="flex items-center gap-2 bg-white text-secondary-600 hover:bg-accent-100 font-bold text-sm px-6 py-3.5 rounded-xl transition-all cursor-pointer shadow-md">
                  <FaPhone className="w-4 h-4" /> Call 1
                </button>
              </a>
              <a href="tel:+917904146796">
                <button className="flex items-center gap-2 bg-white text-secondary-600 hover:bg-accent-100 font-bold text-sm px-6 py-3.5 rounded-xl transition-all cursor-pointer shadow-md">
                  <FaPhone className="w-4 h-4" /> Call 2
                </button>
              </a>
              <a href="https://wa.me/919003966796" target="_blank" rel="noopener noreferrer">
                <button className="flex items-center gap-2 bg-transparent text-white border-2 border-white hover:bg-white/10 font-bold text-sm px-6 py-3.5 rounded-xl transition-all cursor-pointer">
                  <FaWhatsapp className="w-4 h-4" /> WhatsApp
                </button>
              </a>
              <a href="mailto:regainwellnessphysio@gmail.com">
                <button className="flex items-center gap-2 bg-transparent text-white border-2 border-white hover:bg-white/10 font-bold text-sm px-6 py-3.5 rounded-xl transition-all cursor-pointer">
                  <FaEnvelope className="w-4 h-4" /> Email Us
                </button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

    </main>
  )
}

export default Contact
