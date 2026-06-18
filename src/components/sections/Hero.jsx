import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaArrowRight, FaCheckCircle, FaPhoneAlt } from 'react-icons/fa'
import Button from '../ui/Button'
import cl1 from '../../assets/cl1.webp'
import cl2 from '../../assets/cl2.webp'
import cl3 from '../../assets/cl3.webp'
import cl4 from '../../assets/cl4.webp'
import cl5 from '../../assets/cl5.webp'
import cl6 from '../../assets/cl6.webp'
import cl7 from '../../assets/cl7.webp'
import cl8 from '../../assets/cl8.webp'

const slides = [cl1, cl2, cl3, cl4, cl5, cl6, cl7, cl8]
const SLIDE_DURATION = 5 // seconds each slide
const TOTAL = slides.length

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden"
      style={{ minHeight: 'calc(100vh - 80px)' }}
    >
      {/* ── Background Slideshow ── */}
      <style>{`
        @keyframes kenburns {
          0%   { transform: scale(1)    translateX(0)   translateY(0); }
          100% { transform: scale(1.08) translateX(-1%) translateY(-1%); }
        }
        @keyframes bgFade {
          0%                                        { opacity: 0; }
          ${(1 / TOTAL) * 8}%                       { opacity: 1; }
          ${100 / TOTAL - (1 / TOTAL) * 8}%         { opacity: 1; }
          ${100 / TOTAL}%                           { opacity: 0; }
          100%                                      { opacity: 0; }
        }
        .hero-bg-slide {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0;
          animation:
            bgFade      ${TOTAL * SLIDE_DURATION}s infinite,
            kenburns    ${SLIDE_DURATION}s ease-in-out infinite alternate;
        }
        ${slides.map((_, i) => `.hero-bg-slide:nth-child(${i + 1}) { animation-delay: ${i * SLIDE_DURATION}s, ${i * SLIDE_DURATION}s; }`).join('\n        ')}
      `}</style>

      {slides.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={`Regain Wellness Clinic view ${i + 1}`}
          className="hero-bg-slide"
        />
      ))}

      {/* ── Dark gradient overlay ── */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/65 z-10" />

      {/* ── Content ── */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center px-4 py-24 md:py-36"
           style={{ minHeight: 'calc(100vh - 80px)' }}>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs md:text-sm font-semibold px-5 py-2.5 rounded-full mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-secondary-400 animate-pulse" />
          Coimbatore's Premier Physiotherapy Center
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight max-w-4xl mb-6 drop-shadow-lg"
        >
          Reclaim Your Health,{' '}
          <span className="text-secondary-400">Regain Your Wellness</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-base sm:text-lg md:text-xl text-white/80 max-w-2xl mb-10 leading-relaxed"
        >
          Expert Physiotherapy Care in Coimbatore – Empowering your recovery
          and active lifestyle with personalized, evidence-based treatments.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="flex flex-wrap gap-4 justify-center mb-14"
        >
          <Link to="/contact">
            <Button
              variant="secondary"
              size="lg"
              icon={<FaArrowRight className="w-4 h-4" />}
              iconPosition="right"
            >
              Book Appointment
            </Button>
          </Link>
          <Link to="/services">
            <button className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-white/70 text-white font-semibold text-base hover:bg-white hover:text-primary-600 transition-all duration-300">
              Our Services
            </button>
          </Link>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-wrap gap-6 justify-center text-sm text-white/80"
        >
          {[
            'Now accepting new patients',
            'No referral required',
            '6+ Years of Clinical Expertise',
            'Home based physiotherapy also Available',
          ].map((item) => (
            <span key={item} className="flex items-center gap-2 font-medium">
              <FaCheckCircle className="w-4 h-4 text-secondary-400 flex-shrink-0" />
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      {/* ── Slide indicator dots ── */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <span
            key={i}
            className="block w-2 h-2 rounded-full bg-white/40"
            style={{
              animation: `bgFade ${TOTAL * SLIDE_DURATION}s ${i * SLIDE_DURATION}s infinite`,
              opacity: 0,
            }}
          />
        ))}
      </div>
    </section>
  )
}

export default Hero
