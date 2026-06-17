import { motion } from 'framer-motion'
import { FaShieldAlt, FaLock, FaUserShield, FaDatabase } from 'react-icons/fa'
import SEO from '../components/common/SEO'

const Privacy = () => {
  return (
    <main className="flex-1 bg-neutral-50/50 animate-fade-in">
      <SEO
        title="Privacy Policy"
        description="Privacy Policy for Regain Wellness Physiotherapy Center. Learn how we collect, store, and manage patient data and booking forms in Coimbatore."
        keywords="privacy policy regain wellness, clinic data privacy, medical record privacy coimbatore"
        ogImage="/logo.svg"
      />

      {/* Header */}
      <section className="bg-gradient-to-br from-primary-800 to-primary-600 py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08),transparent_60%)] pointer-events-none" />
        <div className="container-max relative z-10 text-white">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-3 py-1 rounded-full text-xs font-semibold mb-4">
              <FaShieldAlt className="text-secondary-300" /> Patient Trust
            </div>
            <h1 className="text-4xl font-bold tracking-tight mb-2">Privacy Policy</h1>
            <p className="text-white/80 max-w-lg mx-auto text-base">How we protect your personal and medical information</p>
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
                At Regain Wellness Physiotherapy Center, we prioritize the confidentiality and safety of your personal and medical information. This Privacy Policy details how we collect, use, and store information when you visit our website, fill out contact forms, or schedule physical therapy sessions.
              </p>
            </div>

            <hr className="border-neutral-100" />

            {/* Section 1 */}
            <div className="space-y-3">
              <h2 className="text-lg font-bold text-primary-500 flex items-center gap-2">
                <FaLock className="text-secondary-400 w-4 h-4" /> 1. Information We Collect
              </h2>
              <p>
                When you interact with our clinic online or book an appointment, we may collect the following details:
              </p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li><strong>Personal Identity:</strong> Your full name, email address, phone number, and preferred date/time.</li>
                <li><strong>Medical Information:</strong> Treatment symptoms, notes, and records you share to customize your rehabilitation.</li>
                <li><strong>Usage Details:</strong> IP address, device specs, browser type, and page interactions (via cookie tools for performance analytics).</li>
              </ul>
            </div>

            {/* Section 2 */}
            <div className="space-y-3">
              <h2 className="text-lg font-bold text-primary-500 flex items-center gap-2">
                <FaDatabase className="text-secondary-400 w-4 h-4" /> 2. How We Use Your Data
              </h2>
              <p>
                We process your details exclusively to improve your experience and manage medical scheduling:
              </p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>To confirm and coordinate appointment times.</li>
                <li>To contact you via Call or WhatsApp regarding reminders, changes, or medical evaluations.</li>
                <li>To direct form inquiries directly to Dr. Mohammed Irshath so your care begins immediately.</li>
                <li>To review website performance and improve loading speeds.</li>
              </ul>
            </div>

            {/* Section 3 */}
            <div className="space-y-3">
              <h2 className="text-lg font-bold text-primary-500 flex items-center gap-2">
                <FaUserShield className="text-secondary-400 w-4 h-4" /> 3. Data Confidentiality & Sharing
              </h2>
              <p>
                <strong>We do not sell, rent, or trade your data to third parties.</strong> Your files are accessible only to Dr. Mohammed Irshath and authorized clinic staff directly involved in your care.
              </p>
              <p>
                We use secure database networks (like Supabase) and messaging services (like EmailJS and WhatsApp Integration) to execute booking submissions. These providers maintain high security standards and are legally bound to protect your data.
              </p>
            </div>

            {/* Section 4 */}
            <div className="space-y-3">
              <h2 className="text-lg font-bold text-primary-500 flex items-center gap-2">
                🛡️ 4. Security & Retention
              </h2>
              <p>
                We apply secure industry practices, including SSL encryption on all connections, to prevent unauthorized access. We retain patient records only as long as necessary to provide continuing medical treatment and comply with legal obligations in India.
              </p>
            </div>

            {/* Contact details */}
            <div className="bg-primary-50/50 rounded-2xl p-6 border border-primary-100/40 mt-8">
              <h3 className="font-bold text-primary-600 mb-2">Questions or Concerns?</h3>
              <p className="text-sm">
                If you have questions about how we handle patient data, want to request removal of your contact history, or wish to update your details, please reach out to us:
              </p>
              <div className="mt-4 text-xs font-semibold space-y-1 text-neutral-800">
                <p>📧 Email: regainwellnessphysio@gmail.com</p>
                <p>📞 Phone: +91 90039 66796</p>
                <p>📍 Location: Kuniyamuthur, Coimbatore, Tamil Nadu 641008</p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  )
}

export default Privacy
