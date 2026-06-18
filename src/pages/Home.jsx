import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import Hero from '../components/sections/Hero'
import ServiceCard from '../components/sections/ServiceCard'
import TestimonialCarousel from '../components/sections/TestimonialCarousel'
import CTASection from '../components/sections/CTASection'
import Button from '../components/ui/Button'
import { SERVICES, STATS } from '../utils/constants'
import { useTestimonials } from '../hooks/useTestimonials'
import { STATIC_BLOGS } from '../hooks/useBlogs'
import {
  FaUsers, FaUserMd, FaAward, FaStar,
  FaArrowRight, FaCheckCircle, FaClock, FaChevronDown, FaQuestionCircle,
} from 'react-icons/fa'
import doctorImg from '../assets/docter.webp'
import cl1 from '../assets/cl1.webp'
import cl2 from '../assets/cl2.webp'
import cl3 from '../assets/cl3.webp'
import cl4 from '../assets/cl4.webp'
import cl5 from '../assets/cl5.webp'
import cl6 from '../assets/cl6.webp'
import cl7 from '../assets/cl7.webp'
import cl8 from '../assets/cl8.webp'

import SEO from '../components/common/SEO'

const statIconMap = { FaUsers, FaUserMd, FaAward, FaStar }


// ── Home FAQ Preview ────────────────────────────────────────────────────────
const HOME_FAQS = [
  { q: 'Do I need a doctor\'s referral to book an appointment?', a: 'No referral needed! You can book directly with us. If you have medical reports or X-rays, please bring them — they help us plan your treatment faster.' },
  { q: 'Is the first consultation free?', a: 'Yes! Your initial consultation and assessment is completely free. We evaluate your condition and explain the treatment plan with transparent pricing — no surprises.' },
  { q: 'How long does recovery usually take?', a: 'Recovery varies based on the condition and your commitment to home exercises. During your first visit, our physiotherapist will give a personalized recovery timeline.' },
  { q: 'Do you offer home visit physiotherapy?', a: 'Yes! We provide home visit services for patients who cannot travel to the clinic. Contact us for availability and pricing.' },
  { q: 'What are your clinic hours?', a: 'Monday to Saturday: 9:00 AM – 7:00 PM. Sunday: 9:00 AM – 1:00 PM at our Kuniyamuthur, Coimbatore clinic.' },
]

const HomeFAQSection = () => {
  const [openIdx, setOpenIdx] = useState(null)
  return (
    <section className="section-padding relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #f0fafa 0%, #fff 50%, #fdf5f0 100%)' }}>
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#0A6B6B]/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#FF6B35]/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl pointer-events-none" />

      <div className="container-max relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 items-start">

          {/* Left — heading */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-28"
          >
            <span className="badge mb-4">Quick Answers</span>
            <h2 className="section-title mb-4 text-[#0A6B6B]">
              Common <span className="text-secondary-500">Questions</span>
            </h2>
            <p className="section-subtitle text-neutral-600 mb-8">
              We know physiotherapy can feel unfamiliar. Here are answers to the questions patients ask us most.
            </p>
            {/* Doctor callout card */}
            <div className="bg-white rounded-2xl p-6 border border-[#0A6B6B]/15 shadow-clinic flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0A6B6B] to-[#0d8a6e] flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                M
              </div>
              <div>
                <p className="font-bold text-neutral-800 text-sm">Dr. Mohammed Irshath</p>
                <p className="text-neutral-500 text-xs mb-2">BPT, MIAP · Chief Physiotherapist</p>
                <p className="text-neutral-600 text-sm leading-relaxed italic">"Every patient deserves clarity about their treatment. I'm here to answer any question you have."</p>
              </div>
            </div>
            {/* View all FAQ link */}
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 mt-6 text-[#0A6B6B] font-semibold hover:gap-4 transition-all duration-200 group"
            >
              <FaQuestionCircle className="w-4 h-4" />
              View All FAQs
              <FaArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          {/* Right — accordion */}
          <div>
            {HOME_FAQS.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`rounded-2xl mb-3 border transition-all duration-300 overflow-hidden ${
                  openIdx === i
                    ? 'border-[#0A6B6B] bg-white shadow-lg'
                    : 'border-neutral-200 bg-white hover:border-[#0A6B6B]/40 hover:shadow-md'
                }`}
              >
                <button
                  onClick={() => setOpenIdx(openIdx === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left cursor-pointer group"
                >
                  <div className="flex items-start gap-3 flex-1 pr-3">
                    <span className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold mt-0.5 transition-all ${
                      openIdx === i ? 'bg-[#0A6B6B] text-white' : 'bg-neutral-100 text-neutral-500 group-hover:bg-[#0A6B6B]/10 group-hover:text-[#0A6B6B]'
                    }`}>{i + 1}</span>
                    <span className={`font-semibold text-[14px] leading-snug transition-colors ${
                      openIdx === i ? 'text-[#0A6B6B]' : 'text-neutral-800 group-hover:text-[#0A6B6B]'
                    }`}>{faq.q}</span>
                  </div>
                  <motion.div animate={{ rotate: openIdx === i ? 180 : 0 }} transition={{ duration: 0.22 }}>
                    <FaChevronDown className={`w-4 h-4 flex-shrink-0 ${openIdx === i ? 'text-[#FF6B35]' : 'text-neutral-400'}`} />
                  </motion.div>
                </button>
                <AnimatePresence initial={false}>
                  {openIdx === i && (
                    <motion.div
                      key="ans"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-1 ml-9">
                        <div className="w-10 h-0.5 bg-[#FF6B35] rounded-full mb-3" />
                        <p className="text-neutral-600 text-sm leading-relaxed">{faq.a}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const Home = () => {
  const { testimonials } = useTestimonials()

  return (
    <main className="flex-1">
      <SEO
        title="Best Physiotherapist in Coimbatore | Physiotherapy Clinic"
        description="Regain Wellness is the leading physiotherapy clinic in Coimbatore. Led by Dr. Mohammed Irshath (BPT, MIAP), we specialize in sports injuries, orthopedic rehabilitation, neurological recovery, back pain treatment, and home visit physiotherapy. Book your free consultation today!"
        keywords="physiotherapy coimbatore, physiotherapist in coimbatore, physiotherapy clinic in coimbatore, best physiotherapist in coimbatore, sports physiotherapy coimbatore, home visit physiotherapy coimbatore, physiotherapy clinic kuniyamuthur, physio therapy coimbatore, physiotherapy center in coimbatore"
        ogImage="/logo.svg"
      />
      {/* Hero Section */}
      <Hero />
      {/* About Us Brief Section */}
      <section className="section-padding bg-white" id="about-brief">
        <div className="container-max">
          <div className="grid lg:grid-cols-[45%_50%] gap-12 lg:gap-16 items-center">
            {/* Left: image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden border border-neutral-200/50 shadow-card-hover bg-neutral-100 relative">
                <img src={doctorImg} alt="Dr. Mohammed Irshath" className="w-full h-auto object-contain" loading="lazy" />
              </div>
              {/* Floating trust badge */}
              <div className="absolute -bottom-4 -left-4 bg-[#0A6B6B] text-white p-4 rounded-2xl shadow-clinic">
                <p className="text-2xl font-bold text-white leading-none">6+ Yrs</p>
                <p className="text-[10px] text-white/80 uppercase tracking-wider font-semibold mt-1">Clinical Expertise</p>
              </div>
            </motion.div>

            {/* Right: text */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="badge mb-4">About Us</span>
              <h2 className="section-title mb-6 text-[#0A6B6B]">
                Empowering Your Journey to <span className="text-secondary-500">Pain-Free Living</span>
              </h2>
              <p className="text-neutral-600 leading-relaxed mb-6">
                Regain Wellness Physiotherapy Center was established in June 2024 under the clinical leadership of <strong>Dr. Mohammed Irshath (BPT, MIAP) at Address
                  Lakshmi nagar,
                  Near nehru aeronautical college,
                  Edayarpalayam, Kuniyamuthur
                  Coimbatore</strong>. Our center has grown into a trusted destination in Coimbatore for advanced pain relief and comprehensive physical rehabilitation.
              </p>
              <p className="text-neutral-600 leading-relaxed mb-8">
                We design highly personalized treatment pathways combining advanced manual therapy, state-of-the-art modality tech, and progressive strengthening programs. Our target is not just symptom management, but finding the root cause of your pain to facilitate long-term health.
              </p>
              <div className="flex gap-4">
                <Link to="/about">
                  <Button variant="primary" size="lg" icon={<FaArrowRight className="w-4 h-4" />} iconPosition="right">
                    About Us
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-neutral-50" id="services">
        <div className="container-max">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="badge mb-4">Our Specializations</span>
            <h2 className="section-title mb-4 text-[#0A6B6B]">
              Comprehensive Physiotherapy <span className="text-secondary-500">Services</span>
            </h2>
            <p className="section-subtitle max-w-2xl mx-auto text-neutral-600">
              From sports injuries to chronic pain, our expert team offers tailored treatments
              to help you recover, rehabilitate, and thrive.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services">
              <Button
                variant="outline"
                size="lg"
                icon={<FaArrowRight className="w-4 h-4" />}
                iconPosition="right"
              >
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-gradient-brand relative overflow-hidden" id="stats">
        {/* Decorative background shape */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,107,53,0.15),transparent_40%)] pointer-events-none" />
        <div className="container-max relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((stat, index) => {
              const Icon = statIconMap[stat.icon]
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="text-center p-6 bg-white/10 rounded-2xl border border-white/20 hover:bg-white/15 transition-all"
                >
                  {Icon && <Icon className="w-8 h-8 mx-auto mb-3 text-secondary-400" />}
                  <div className="text-4xl font-bold text-white mb-1 tracking-tight">{stat.value}</div>
                  <div className="text-white/75 text-sm font-medium">{stat.label}</div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding bg-white" id="why-us">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column: Text & List */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="badge mb-4">Why Choose Us</span>
              <h2 className="section-title mb-6 text-[#0A6B6B]">
                Experience Healthcare <span className="text-secondary-500">That Cares</span>
              </h2>
              <p className="section-subtitle mb-8 text-neutral-600">
                At Regain Wellness, we go beyond treating symptoms. We empower you with the
                knowledge, professional guidance, and tools to achieve lasting health and wellbeing.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  'Evidence-based treatment protocols',
                  'Personalized recovery plans for every patient',
                  'Cutting-edge equipment & techniques',
                  'Multilingual staff (Tamil, English, Hindi)',
                  'Flexible appointment scheduling',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <FaCheckCircle className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                    <span className="text-neutral-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <div>
                <Link to="/about">
                  <Button variant="primary" size="lg">
                    Learn More
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Right Column: Visual Elements & Progress bars */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-6"
            >
              {/* Clinic Image Slideshow */}
              <div className="relative rounded-3xl overflow-hidden border border-neutral-200/50 shadow-card-hover bg-neutral-100 aspect-16/10">
                <style>{`
                  @keyframes clinicFade {
                    0%   { opacity: 0; }
                    6%   { opacity: 1; }
                    22%  { opacity: 1; }
                    28%  { opacity: 0; }
                    100% { opacity: 0; }
                  }
                  .clinic-slide { 
                    position: absolute; inset: 0;
                    width: 100%; height: 100%;
                    object-fit: cover;
                    animation: clinicFade 32s infinite;
                    opacity: 0;
                  }
                  .clinic-slide:nth-child(1) { animation-delay: 0s; }
                  .clinic-slide:nth-child(2) { animation-delay: 4s; }
                  .clinic-slide:nth-child(3) { animation-delay: 8s; }
                  .clinic-slide:nth-child(4) { animation-delay: 12s; }
                  .clinic-slide:nth-child(5) { animation-delay: 16s; }
                  .clinic-slide:nth-child(6) { animation-delay: 20s; }
                  .clinic-slide:nth-child(7) { animation-delay: 24s; }
                  .clinic-slide:nth-child(8) { animation-delay: 28s; }
                `}</style>
                <img src={cl1} className="clinic-slide" alt="Clinic view 1" />
                <img src={cl2} className="clinic-slide" alt="Clinic view 2" />
                <img src={cl3} className="clinic-slide" alt="Clinic view 3" />
                <img src={cl4} className="clinic-slide" alt="Clinic view 4" />
                <img src={cl5} className="clinic-slide" alt="Clinic view 5" />
                <img src={cl6} className="clinic-slide" alt="Clinic view 6" />
                <img src={cl7} className="clinic-slide" alt="Clinic view 7" />
                <img src={cl8} className="clinic-slide" alt="Clinic view 8" />

                {/* Floating pill for recovery time */}
                <div className="absolute bottom-4 left-4 bg-[#0A6B6B]/90 backdrop-blur-md text-white border border-white/20 p-4 rounded-2xl shadow-clinic z-10">
                  <p className="text-[10px] text-white/75 uppercase tracking-wider font-semibold mb-0.5">
                    Average Recovery Time
                  </p>
                  <p className="text-xl font-bold text-white">4–6 Weeks</p>
                  <p className="text-white/60 text-xs mt-0.5">For musculoskeletal conditions</p>
                </div>
              </div>

              {/* Progress bars card */}
              <div className="bg-gradient-to-br from-primary-50/50 to-accent-100/50 border border-primary-100/50 rounded-3xl p-6 space-y-4">
                {[
                  { label: 'Recovery Rate', value: 98, color: 'bg-primary-500' },
                  { label: 'Patient Satisfaction', value: 97, color: 'bg-secondary-500' },
                  { label: 'Return to Sport', value: 94, color: 'bg-primary-400' },
                ].map((bar) => (
                  <div key={bar.label}>
                    <div className="flex justify-between text-sm font-semibold text-neutral-800 mb-1.5">
                      <span>{bar.label}</span>
                      <span>{bar.value}%</span>
                    </div>
                    <div className="h-3 bg-white border border-neutral-200/20 rounded-full overflow-hidden shadow-inner">
                      <motion.div
                        className={`h-full ${bar.color} rounded-full`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${bar.value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-accent-100/30" id="testimonials">
        <div className="container-max">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="badge mb-4">Patient Stories</span>
            <h2 className="section-title mb-4 text-[#0A6B6B]">
              Real Results, <span className="text-secondary-500">Real People</span>
            </h2>
            <p className="section-subtitle max-w-2xl mx-auto text-neutral-600">
              Don't just take our word for it. Hear directly from our patients about their
              transformation journeys and back-to-health success.
            </p>
          </motion.div>
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="section-padding bg-white" id="blog-preview">
        <div className="container-max">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="badge mb-4">Latest Articles</span>
            <h2 className="section-title mb-4 text-[#0A6B6B]">
              Health &amp; Wellness <span className="text-secondary-500">Blog</span>
            </h2>
            <p className="section-subtitle max-w-2xl mx-auto text-neutral-600">
              Expert tips, recovery guides, and physiotherapy insights from our clinical team.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {STATIC_BLOGS.slice(0, 3).map((blog, i) => (
              <motion.article
                key={blog.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-clinic hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 border border-neutral-100 hover:border-primary-100 flex flex-col"
              >
                <Link to={`/blog/${blog.slug}`} className="flex flex-col flex-1">
                  {/* Thumbnail */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    <span className="absolute bottom-3 left-3 bg-secondary-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
                      {blog.category}
                    </span>
                  </div>
                  {/* Body */}
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-neutral-400 text-xs mb-3">
                      <FaClock className="w-3 h-3" />
                      <span>{blog.readMins} min read</span>
                    </div>
                    <h3 className="font-bold text-neutral-800 text-base mb-2 group-hover:text-primary-600 transition-colors leading-snug flex-1">
                      {blog.title}
                    </h3>
                    <p className="text-neutral-500 text-sm leading-relaxed mb-4 line-clamp-2">
                      {blog.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-primary-500 text-sm font-semibold group-hover:gap-3 transition-all duration-200 mt-auto">
                      Read more <FaArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>

          <div className="text-center">
            <Link to="/blog">
              <Button variant="outline" size="lg" icon={<FaArrowRight className="w-4 h-4" />} iconPosition="right">
                View All Articles
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── FAQ Preview Section ──────────────────────────────────────── */}
      <HomeFAQSection />

      {/* Call to Action Section */}
      <CTASection />
    </main>
  )
}

export default Home
