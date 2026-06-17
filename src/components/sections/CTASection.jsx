import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaArrowRight, FaPhone } from 'react-icons/fa'
import Button from '../ui/Button'
import { CLINIC } from '../../utils/constants'

/**
 * Call-to-action section with gradient background
 */
const CTASection = ({
  title = 'Ready to Start Your Recovery Journey?',
  subtitle = 'Take the first step toward better health. Book a free consultation with our expert physiotherapists today.',
  primaryLabel = 'Book Free Consultation',
  primaryTo = '/contact',
  showPhone = true,
}) => {
  return (
    <section className="section-padding bg-gradient-brand relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-secondary-500/20 rounded-full" />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container-max relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block bg-white/10 border border-white/20 text-white text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            Take Action Today
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 max-w-2xl mx-auto leading-tight">
            {title}
          </h2>

          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
            {subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to={primaryTo}>
              <Button
                variant="secondary"
                size="lg"
                icon={<FaArrowRight className="w-4 h-4" />}
                iconPosition="right"
              >
                {primaryLabel}
              </Button>
            </Link>

            {showPhone && (
              <a href={`tel:${CLINIC.phone}`}>
                <Button
                  variant="white"
                  size="lg"
                  icon={<FaPhone className="w-4 h-4" />}
                >
                  {CLINIC.phone}
                </Button>
              </a>
            )}
          </div>

          {/* Trust signals */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-8 text-white/60 text-sm">
            {['No waiting lists', 'Free initial consultation', 'Insurance accepted'].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary-400" />
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CTASection
