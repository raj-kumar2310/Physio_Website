import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaChevronDown, FaPhone, FaWhatsapp, FaQuestionCircle } from 'react-icons/fa'
import CTASection from '../components/sections/CTASection'
import SEO from '../components/common/SEO'


// ── FAQ Data ──────────────────────────────────────────────────────────────────
const FAQ_CATEGORIES = [
  {
    id: 'appointments',
    label: '📅 Appointments',
    questions: [
      {
        q: 'Do I need a doctor\'s referral to book an appointment?',
        a: 'No referral needed! You can book directly with us. However, if you have medical reports, prescriptions, or X-rays, please bring them — they help us understand your condition better and plan your treatment faster.',
      },
      {
        q: 'How do I book an appointment?',
        a: 'You can book via our website\'s "Book Appointment" button, call us directly, or WhatsApp us. We offer flexible morning and evening slots from Monday to Saturday. Sunday morning slots are also available.',
      },
      {
        q: 'What is your cancellation policy?',
        a: 'We request 24-hour notice for cancellations so we can offer that slot to another patient. Late cancellations (under 4 hours) may incur a nominal fee. We understand emergencies — just let us know.',
      },
      {
        q: 'How long is a typical session?',
        a: 'Initial assessments take 45–60 minutes. Follow-up treatment sessions are typically 30–45 minutes depending on your condition and the therapy involved. We never rush your care.',
      },
    ],
  },
  {
    id: 'treatment',
    label: '💊 Treatment',
    questions: [
      {
        q: 'How long does recovery usually take?',
        a: 'Recovery varies based on the condition, severity, age, and your commitment to home exercises. During your first visit, our physiotherapist will provide a realistic, personalized recovery timeline.',
      },
      {
        q: 'What should I wear to my physiotherapy session?',
        a: 'Wear loose, comfortable clothing that allows easy movement and access to the area being treated. For example, shorts for knee or leg conditions, or a loose top for shoulder and neck issues.',
      },
      {
        q: 'Will physiotherapy be painful?',
        a: 'Some techniques may cause mild discomfort — especially manual therapy or dry needling — but we always work within your pain tolerance. Good communication is key. Pain above 4/10 means we adjust immediately.',
      },
      {
        q: 'Do you provide home exercise programs?',
        a: 'Absolutely. Every patient receives a customized home exercise program. Consistent home practice between sessions dramatically speeds up your recovery and helps prevent recurrence.',
      },
      {
        q: 'Do you offer home visit physiotherapy?',
        a: 'Yes, we provide home visit services for patients with mobility limitations or post-surgical conditions who cannot travel to the clinic. Contact us for availability and pricing.',
      },
    ],
  },
  {
    id: 'clinic',
    label: '🏥 Our Clinic',
    questions: [
      {
        q: 'Where is Regain Wellness located?',
        a: 'We are located in Kuniyamuthur, Coimbatore, Tamil Nadu. We are conveniently accessible and have ample parking. Use our "Get Directions" link on the Contact page for precise navigation.',
      },
      {
        q: 'What are your clinic hours?',
        a: 'Monday to Saturday: 9:00 AM – 7:00 PM. Sunday: 9:00 AM – 1:00 PM. We recommend calling ahead for Sunday visits to confirm availability.',
      },
      {
        q: 'Is your physiotherapist qualified?',
        a: 'Yes! Our clinic is led by Dr. Mohammed Irshath (BPT, MIAP), a highly experienced physiotherapist with advanced expertise in musculoskeletal, neurological, and sports rehabilitation. Your care is in expert hands.',
      },
      {
        q: 'Can I get a clinic tour before committing?',
        a: 'Of course! We warmly welcome prospective patients to visit and see our facilities. Just call or WhatsApp us to schedule a brief tour at your convenience — no obligation.',
      },
    ],
  },
  {
    id: 'costs',
    label: '💳 Costs & Insurance',
    questions: [
      {
        q: 'Is the first consultation free?',
        a: 'Yes! Your initial consultation and assessment is complimentary. We believe in building trust first. During this session, we evaluate your condition and explain the treatment plan with transparent pricing.',
      },
      {
        q: 'Do you accept insurance?',
        a: 'We work with most major insurance providers. Please contact us with your insurance details and we\'ll verify coverage before your appointment. We also provide treatment bills and receipts for reimbursement.',
      },
      {
        q: 'What payment methods do you accept?',
        a: 'We accept cash, UPI (GPay, PhonePe, Paytm), debit/credit cards, and online transfers. Payment is collected after each session for your convenience.',
      },
    ],
  },
]

// ── Animated FAQ Item ─────────────────────────────────────────────────────────
const FAQItem = ({ faq, index, isOpen, onToggle }) => (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.05 }}
    className={`rounded-2xl mb-3 overflow-hidden border transition-all duration-300 ${
      isOpen
        ? 'border-[#0A6B6B] shadow-lg bg-white'
        : 'border-neutral-100 bg-white hover:border-[#0A6B6B]/30 hover:shadow-md'
    }`}
  >
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer group"
    >
      <div className="flex items-start gap-4 flex-1 pr-4">
        <span
          className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold mt-0.5 transition-colors ${
            isOpen ? 'bg-[#0A6B6B] text-white' : 'bg-neutral-100 text-neutral-500 group-hover:bg-[#0A6B6B]/10 group-hover:text-[#0A6B6B]'
          }`}
        >
          {index + 1}
        </span>
        <span className={`text-[15px] font-semibold leading-snug transition-colors ${isOpen ? 'text-[#0A6B6B]' : 'text-neutral-800 group-hover:text-[#0A6B6B]'}`}>
          {faq.q}
        </span>
      </div>
      <motion.div
        animate={{ rotate: isOpen ? 180 : 0 }}
        transition={{ duration: 0.25 }}
        className="flex-shrink-0"
      >
        <FaChevronDown
          className={`w-4 h-4 transition-colors ${isOpen ? 'text-[#FF6B35]' : 'text-neutral-400'}`}
        />
      </motion.div>
    </button>

    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          key="answer"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <div className="px-6 pb-6 pt-1 ml-11">
            <div className="w-12 h-0.5 bg-[#FF6B35] mb-3 rounded-full" />
            <p className="text-neutral-600 text-sm leading-relaxed">{faq.a}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
)

// ── Page Component ────────────────────────────────────────────────────────────
const FAQ = () => {
  const [activeCategory, setActiveCategory] = useState('appointments')
  const [openIndex, setOpenIndex] = useState(0)


  // Reset open index when category changes
  const handleCategoryChange = (id) => {
    setActiveCategory(id)
    setOpenIndex(0)
  }

  const currentCategory = FAQ_CATEGORIES.find((c) => c.id === activeCategory)

  return (
    <main className="flex-1">
      <SEO
        title="Frequently Asked Questions (FAQ) - Physiotherapy"
        description="Find answers to common questions about physical therapy, booking appointments, home visits, costs, and insurance coverage at Regain Wellness in Coimbatore."
        keywords="physiotherapy questions coimbatore, physical therapy cost coimbatore, physiotherapy FAQ, home visit charges, doctor referral coimbatore"
        ogImage="/logo.svg"
      />

      {/* ── Hero ─────────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#063030] via-[#0A6B6B] to-[#0d8a6e] py-24 md:py-32 text-center">
        {/* Decorative dots */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '28px 28px' }}
        />
        {/* Glowing blob */}
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-secondary-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container-max relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur text-white text-xs font-semibold px-4 py-2 rounded-full mb-6">
              <FaQuestionCircle className="w-3.5 h-3.5 text-secondary-300" /> Got Questions? We Have Answers
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-5 leading-tight">
              Frequently Asked <span className="text-secondary-300">Questions</span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Everything you need to know about physiotherapy at Regain Wellness — from booking your first appointment to what to expect during treatment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Category Tabs ─────────────────────────────────────────────────────── */}
      <section className="bg-white border-b border-neutral-100 sticky top-0 z-30 shadow-sm">
        <div className="container-max">
          <div className="flex gap-2 overflow-x-auto py-4 scrollbar-hide">
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeCategory === cat.id
                    ? 'bg-[#0A6B6B] text-white shadow-md scale-105'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:scale-105'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ Grid ──────────────────────────────────────────────────────────── */}
      <section className="section-padding bg-neutral-50">
        <div className="container-max max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-8 flex items-center gap-3">
                <span className="text-2xl">{currentCategory?.label.split(' ')[0]}</span>
                <div>
                  <h2 className="text-2xl font-bold text-neutral-800">
                    {currentCategory?.label.split(' ').slice(1).join(' ')}
                  </h2>
                  <p className="text-neutral-500 text-sm">{currentCategory?.questions.length} questions</p>
                </div>
              </div>

              {currentCategory?.questions.map((faq, i) => (
                <FAQItem
                  key={i}
                  faq={faq}
                  index={i}
                  isOpen={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── Still have questions? banner ─────────────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="container-max max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#063030] to-[#0A6B6B] rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
            <div className="relative z-10">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Still have a question?</h2>
              <p className="text-white/70 mb-8 max-w-xl mx-auto text-sm md:text-base">
                Our team is happy to help. Reach out via call, WhatsApp, or visit us at our Kuniyamuthur clinic.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <a href="tel:+919003966796" className="inline-flex items-center gap-2 bg-white text-[#0A6B6B] font-bold px-6 py-3 rounded-xl hover:bg-neutral-100 transition-all shadow">
                  <FaPhone className="w-4 h-4" /> Call Us
                </a>
                <a
                  href="https://wa.me/919003966796"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-500 text-white font-bold px-6 py-3 rounded-xl hover:bg-green-600 transition-all shadow"
                >
                  <FaWhatsapp className="w-4 h-4" /> WhatsApp
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-[#FF6B35] text-white font-bold px-6 py-3 rounded-xl hover:bg-[#e65a26] transition-all shadow"
                >
                  Send a Message
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <CTASection />
    </main>
  )
}

export default FAQ
