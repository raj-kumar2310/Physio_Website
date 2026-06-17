import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  FaBullseye, FaSearch, FaHeart, FaUsers, FaAward, FaTrophy, FaStar,
  FaBuilding, FaCheckCircle,
  FaCalendarAlt, FaPhone
} from 'react-icons/fa'
import CTASection from '../components/sections/CTASection'
import Button from '../components/ui/Button'
import { CLINIC } from '../utils/constants'
import doctorImg from '../assets/docter.webp'
import SEO from '../components/common/SEO'

import cl1 from '../assets/cl1.webp'
import cl2 from '../assets/cl2.webp'
import cl3 from '../assets/cl3.webp'
import cl4 from '../assets/cl4.webp'
import cl5 from '../assets/cl5.webp'
import cl6 from '../assets/cl6.webp'
import cl7 from '../assets/cl7.webp'
import cl8 from '../assets/cl8.webp'

// ── Animated Counter Sub-component ────────────────────────────────────────────
const AnimatedCounter = ({ target, suffix = '', duration = 2, prefix = '' }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const controls = animate(0, target, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => setDisplayValue(Math.round(v)),
    })
    return () => controls.stop()
  }, [isInView, target, duration])

  return (
    <span ref={ref}>
      {prefix}{displayValue.toLocaleString()}{suffix}
    </span>
  )
}



// ── Facilities gallery ─────────────────────────────────────────────────────────
const FACILITIES = [
  { src: cl5, caption: 'Treatment Room', overlay: 'Comfortable treatment bed with electrotherapy equipment' },
  { src: cl7, caption: 'Consultation Room', overlay: 'Dr. Mohammed Irshath\'s consultation desk' },
  { src: cl8, caption: 'Therapy Room', overlay: 'Equipped with advanced physiotherapy machines' },
  { src: cl6, caption: 'Exercise Therapy', overlay: 'Stretching and rehabilitation exercises' },
  { src: cl1, caption: 'Electrotherapy Setup', overlay: 'Modern electrotherapy treatment setup' },
  { src: cl3, caption: 'Doctor\'s Office', overlay: 'Professional consultation area' },
  { src: cl4, caption: 'Wax Therapy Equipment', overlay: 'Paraffin wax therapy for pain relief' },
  { src: cl2, caption: 'Our Clinic', overlay: 'Regain Wellness Physiotherapy Clinic' },
]

// ── Milestones timeline ────────────────────────────────────────────────────────
const MILESTONES = [
  { year: 'Jun 2024', icon: FaBuilding, title: 'Clinic Founded', desc: 'Started with vision of providing accessible physiotherapy care' },
  { year: 'Aug 2024', icon: FaAward, title: 'Advanced Equipment', desc: 'Equipped with state-of-the-art physiotherapy tools' },
  { year: 'Oct 2024', icon: FaUsers, title: 'Growing Community', desc: 'Successfully treating patients with personalized care' },
  { year: 'Dec 2024', icon: FaStar, title: 'Excellence in Care', desc: 'Recognized for dedicated patient rehabilitation' },
]

// ── Stats data ─────────────────────────────────────────────────────────────────
const STATS = [
  { icon: FaUsers,    target: 1500, suffix: '+', label: 'Happy Patients' },
  { icon: FaCheckCircle, target: 92, suffix: '%', label: 'Success Rate' },
  { icon: FaAward, target: 12, suffix: '+', label: 'Years of Expertise' },
  { icon: FaHeart,    target: 25,   suffix: '+', label: 'Treatment Types' },
]

// ── MVV data ──────────────────────────────────────────────────────────────────
const MVV = [
  {
    icon: FaBullseye,
    title: 'Our Mission',
    body: 'To provide compassionate, evidence-based physiotherapy care that empowers patients to achieve optimal health, mobility, and quality of life through personalized treatment and patient education.',
  },
  {
    icon: FaSearch,
    title: 'Our Vision',
    body: 'To be the most trusted physiotherapy clinic in Coimbatore, recognized for clinical excellence, patient satisfaction, and positive health outcomes. We envision a community where everyone has access to quality rehabilitation care.',
  },
  {
    icon: FaHeart,
    title: 'Our Values',
    body: 'Patient-centered care, clinical excellence, integrity, compassion, and continuous learning. We believe in treating every patient as an individual and going above and beyond their expectations.',
  },
]



// ─────────────────────────────────────────────────────────────────────────────
const About = () => {
  return (
    <main className="flex-1">
      <SEO
        title="About Us - Dr. Mohammed Irshath & Regain Wellness"
        description="Learn about Regain Wellness Physiotherapy Center in Kuniyamuthur, Coimbatore. Led by Chief Physiotherapist Dr. Mohammed Irshath (BPT, MIAP) with 12+ years of experience, we provide modern facilities and personalized rehabilitation care."
        keywords="about regain wellness, Dr Mohammed Irshath physiotherapist, physiotherapy clinic kuniyamuthur, coimbatore physiotherapist experience, best physio doctor coimbatore"
        ogImage="/logo.svg"
      />


      {/* ── Section 1: Page Header ── */}
      <section className="bg-gradient-to-br from-primary-500 via-primary-600 to-primary-800 py-[60px] px-10 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(245,245,220,0.08),transparent_60%)] pointer-events-none" />
        <div className="container-max relative z-10">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight">About Regain Wellness</h1>
            <p className="text-lg text-accent-100 font-medium mb-4">Our Journey to Excellence in Physiotherapy</p>
            <p className="text-white/70 text-[15px] max-w-2xl mx-auto leading-relaxed">
              Founded with a commitment to providing personalized, evidence-based physiotherapy care, Regain Wellness has
              become a trusted name in Coimbatore for pain relief and rehabilitation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Section 2: Our Story ── */}
      <section className="section-padding bg-white" id="our-story">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            {/* Left: text */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="badge mb-4">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-bold text-primary-500 mb-6 leading-tight">Our Story</h2>
              <div className="space-y-5 text-[14px] text-neutral-600 leading-[1.8]">
                <p>
                  Regain Wellness Physiotherapy Center was founded in June 2024 with a simple yet powerful vision: to provide accessible,
                  high-quality physiotherapy care to everyone in our community. What started as a small clinic has
                  grown into a thriving center with state-of-the-art facilities.
                </p>
                <p>
                  Our founder and chief physiotherapist, <span className="font-semibold text-primary-600">Dr. Mohammed Irshath (BPT, MIAP)</span>, brought
                  extensive expertise and a deep commitment to patient-centered care. Every treatment protocol used is evidence-based, and
                  every patient receives a personalized recovery plan tailored to their specific needs directly under his care.
                </p>
                <p>
                  Today, we're proud to have served over 1,500 satisfied patients, with a success rate of 92% in pain management and
                  recovery. Our commitment remains unchanged: provide the best physiotherapy care with compassion, expertise, and
                  unwavering dedication to our patients' wellbeing.
                </p>
              </div>
            </motion.div>

            {/* Right: image */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="rounded-2xl overflow-hidden shadow-card-hover">
                <img src={doctorImg} alt="Dr. Mohammed Irshath" className="w-full h-auto object-contain bg-neutral-50" loading="lazy" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Section 3: Mission, Vision, Values ── */}
      <section className="section-padding" style={{ backgroundColor: '#F5F5DC' }} id="mvv">
        <div className="container-max">
          <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="badge mb-4">Who We Are</span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-500">Mission, Vision & Values</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MVV.map(({ icon: Icon, title, body }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="bg-white border border-neutral-100 rounded-2xl p-7 hover:shadow-card-hover transition-all duration-300"
              >
                <div className="w-14 h-14 bg-secondary-50 rounded-2xl flex items-center justify-center mb-5">
                  <Icon className="w-7 h-7 text-secondary-500" />
                </div>
                <h3 className="text-xl font-bold text-primary-500 mb-3">{title}</h3>
                <p className="text-[13px] text-neutral-600 leading-relaxed">{body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      {/* ── Section 5: Our Facilities ── */}
      <section className="section-padding bg-primary-500" id="facilities">
        <div className="container-max">
          <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">State-of-the-Art Facilities</h2>
            <p className="text-white/70 text-base">Designed for your comfort and effective recovery</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {FACILITIES.map((fac, i) => (
              <motion.div
                key={fac.caption}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative rounded-2xl overflow-hidden group cursor-pointer"
                style={{ height: '300px' }}
              >
                <img
                  src={fac.src}
                  alt={fac.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Gradient base */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-primary-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6">
                  <p className="text-white text-center text-sm font-medium leading-relaxed">{fac.overlay}</p>
                </div>
                {/* Caption */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white text-[14px] font-semibold text-center">{fac.caption}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section 6: Milestones Timeline ── */}
      <section className="section-padding" style={{ backgroundColor: '#F5F5DC' }} id="milestones">
        <div className="container-max">
          <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="badge mb-4">Our Journey</span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-500">Milestones & Achievements</h2>
          </motion.div>

          {/* Horizontal timeline on md+, vertical on mobile */}
          <div className="relative">
            {/* Connecting line (desktop) */}
            <div className="hidden md:block absolute top-8 left-0 right-0 h-0.5 bg-primary-200 z-0" style={{ top: '32px' }} />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-4 relative z-10">
              {MILESTONES.map(({ year, icon: Icon, title, desc }, i) => (
                <motion.div
                  key={year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col items-center text-center"
                >
                  {/* Year bubble */}
                  <div className="w-16 h-16 rounded-full bg-primary-500 flex items-center justify-center mb-3 shadow-clinic flex-shrink-0 ring-4 ring-white">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm border border-neutral-100 w-full">
                    <span className="text-secondary-500 text-xs font-bold uppercase tracking-wider">{year}</span>
                    <h4 className="text-sm font-bold text-primary-600 mt-1 mb-1">{title}</h4>
                    <p className="text-neutral-500 text-xs leading-relaxed">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 7: Impressive Statistics ── */}
      <section className="section-padding bg-secondary-500 relative overflow-hidden" id="stats">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.1),transparent_50%)] pointer-events-none" />
        <div className="container-max relative z-10">
          <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Our Impact at a Glance</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {STATS.map(({ icon: Icon, target, suffix, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/15 border border-white/20 rounded-xl p-8 text-center hover:bg-white/20 transition-all"
              >
                <Icon className="w-8 h-8 text-white/80 mx-auto mb-4" />
                <div className="text-5xl font-bold text-white mb-2 tracking-tight">
                  <AnimatedCounter target={target} suffix={suffix} duration={2} />
                </div>
                <p className="text-white/80 text-[14px] font-medium">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section 8: CTA ── */}
      <CTASection
        title="Ready to Experience Our Care?"
        subtitle="Take the first step toward better health. Our expert team is ready to guide your recovery journey."
        primaryLabel="Book Your Appointment"
        primaryTo="/contact"
        showPhone
      />
    </main>
  )
}

export default About
