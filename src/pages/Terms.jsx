import { motion } from 'framer-motion'
import { FaFileContract, FaRegCalendarTimes, FaCreditCard, FaUserNurse } from 'react-icons/fa'
import SEO from '../components/common/SEO'

const Terms = () => {
  return (
    <main className="flex-1 bg-neutral-50/50 animate-fade-in">
      <SEO
        title="Terms of Service"
        description="Terms of Service for Regain Wellness Physiotherapy Center. Read our clinic guidelines, scheduling terms, and cancellation policies in Coimbatore."
        keywords="terms of service regain wellness, clinic appointment terms coimbatore, booking cancellation policy"
        ogImage="/logo.svg"
      />

      {/* Header */}
      <section className="bg-gradient-to-br from-primary-800 to-primary-600 py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08),transparent_60%)] pointer-events-none" />
        <div className="container-max relative z-10 text-white">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-3 py-1 rounded-full text-xs font-semibold mb-4">
              <FaFileContract className="text-secondary-300" /> Guidelines
            </div>
            <h1 className="text-4xl font-bold tracking-tight mb-2">Terms of Service</h1>
            <p className="text-white/80 max-w-lg mx-auto text-base">Guidelines and clinic policies for a smooth recovery journey</p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-max max-w-4xl bg-white rounded-3xl border border-neutral-100 shadow-clinic p-8 md:p-12">
          
          <div className="prose prose-teal max-w-none space-y-8 text-neutral-600 text-sm md:text-base leading-relaxed">
            <div>
              <p className="text-xs text-neutral-400">Last updated: June 16, 2026</p>
              <p className="mt-4">
                Welcome to Regain Wellness Physiotherapy Center. By visiting our website or scheduling services with our clinic, you agree to comply with the terms and policies outlined below. These terms exist to ensure mutual respect, safety, and a highly efficient environment for all patients.
              </p>
            </div>

            <hr className="border-neutral-100" />

            {/* Section 1 */}
            <div className="space-y-3">
              <h2 className="text-lg font-bold text-primary-500 flex items-center gap-2">
                <FaUserNurse className="text-secondary-400 w-4 h-4" /> 1. Scope of Physiotherapy Services
              </h2>
              <p>
                Regain Wellness provides clinical physical assessments, manual therapy, sports rehabilitation, neurological recovery, electrotherapy, and customized home exercise planning. 
              </p>
              <p>
                <strong>Free Consultation:</strong> The complimentary initial consultation covers assessment and treatment recommendations. Any subsequent therapy sessions will be billed according to standard clinic rates.
              </p>
            </div>

            {/* Section 2 */}
            <div className="space-y-3">
              <h2 className="text-lg font-bold text-primary-500 flex items-center gap-2">
                <FaRegCalendarTimes className="text-secondary-400 w-4 h-4" /> 2. Booking and Cancellation Policy
              </h2>
              <p>
                To provide the best scheduling availability to patients in need:
              </p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Appointments can be scheduled online, via WhatsApp, or over phone.</li>
                <li><strong>Cancellations:</strong> If you must cancel or reschedule, please provide at least **24 hours notice**.</li>
                <li><strong>Late Arrivals:</strong> Late arrivals will be treated for the remaining time of the scheduled slot so as not to disrupt subsequent patient visits.</li>
              </ul>
            </div>

            {/* Section 3 */}
            <div className="space-y-3">
              <h2 className="text-lg font-bold text-primary-500 flex items-center gap-2">
                <FaCreditCard className="text-secondary-400 w-4 h-4" /> 3. Fee Structure &amp; Payments
              </h2>
              <p>
                Payment is expected at the completion of each session. We accept:
              </p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>UPI Payments (GPay, PhonePe, Paytm, BHIM)</li>
                <li>Cash payments</li>
                <li>Debit and credit cards</li>
                <li>Online bank transfers</li>
              </ul>
              <p>
                Receipts and structured clinical treatment bills will be provided upon request for insurance reimbursement purposes.
              </p>
            </div>

            {/* Section 4 */}
            <div className="space-y-3">
              <h2 className="text-lg font-bold text-primary-500 flex items-center gap-2">
                ⚠️ 4. Medical Disclaimer &amp; Liability
              </h2>
              <p>
                Physiotherapy requires active patient collaboration. Although our treatments are evidence-based, recovery rates depend heavily on compliance with clinical guidelines and home exercise regimes. 
              </p>
              <p>
                If you experience sharp pain or discomfort during any home exercises, you are advised to stop immediately and report to Dr. Mohammed Irshath. Regain Wellness is not responsible for injuries arising from exercises performed incorrectly or without guidance.
              </p>
            </div>

            {/* Contact details */}
            <div className="bg-primary-50/50 rounded-2xl p-6 border border-primary-100/40 mt-8">
              <h3 className="font-bold text-primary-600 mb-2">Need Clarification?</h3>
              <p className="text-sm">
                If you have questions about clinic policies, session costs, or custom packages, please get in touch with our team:
              </p>
              <div className="mt-4 text-xs font-semibold space-y-1 text-neutral-800">
                <p>📞 Phone: +91 90039 66796</p>
                <p>📧 Email: regainwellnessphysio@gmail.com</p>
                <p>📍 Location: Kuniyamuthur, Coimbatore, Tamil Nadu 641008</p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  )
}

export default Terms
