import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaHome, FaInfoCircle, FaBriefcaseMedical, FaBookOpen, FaQuestionCircle, FaEnvelope, FaCalendarAlt, FaFileContract, FaShieldAlt, FaSitemap } from 'react-icons/fa'
import SEO from '../components/common/SEO'

const Sitemap = () => {
  const mainPages = [
    { name: 'Home', path: '/', icon: FaHome, desc: 'Welcome page of Regain Wellness' },
    { name: 'About Us', path: '/about', icon: FaInfoCircle, desc: 'Our clinic history, doctor profiles and achievements' },
    { name: 'Services', path: '/services', icon: FaBriefcaseMedical, desc: 'Specialized physiotherapy treatments and therapies' },
    { name: 'Blog', path: '/blog', icon: FaBookOpen, desc: 'Health tips, recovery advice and clinical insights' },
    { name: 'Book Appointment', path: '/booking', icon: FaCalendarAlt, desc: 'Fast online appointment scheduler' },
    { name: 'FAQ', path: '/faq', icon: FaQuestionCircle, desc: 'Answers to frequently asked questions' },
    { name: 'Contact', path: '/contact', icon: FaEnvelope, desc: 'Address, phone, map and inquiry form' },
  ]

  const servicesList = [
    { name: 'Pain Management', path: '/services#pain-management' },
    { name: 'Sports Rehabilitation', path: '/services#sports-rehab' },
    { name: 'Neurological Recovery', path: '/services#neuro-rehab' },
    { name: 'Pediatric Care', path: '/services#pediatric' },
    { name: 'Post-Surgery Recovery', path: '/services#post-surgery' },
    { name: 'Wellness & Posture', path: '/services' },
  ]

  const blogsList = [
    { name: 'Exercises to Relieve Lower Back Pain', path: '/blog/exercises-relieve-lower-back-pain' },
    { name: 'Speed Up Sports Injury Recovery', path: '/blog/speed-up-sports-injury-recovery' },
    { name: 'Physiotherapy for Stroke Rehab', path: '/blog/physiotherapy-stroke-rehabilitation' },
    { name: 'Fix Desk Worker Posture', path: '/blog/fix-desk-worker-posture' },
    { name: 'Knee Pain: Rest or Move', path: '/blog/knee-pain-rest-or-move' },
    { name: 'Pediatric Physiotherapy Warning Signs', path: '/blog/pediatric-physiotherapy-signs' },
  ]

  const legalPages = [
    { name: 'Privacy Policy', path: '/privacy', icon: FaShieldAlt },
    { name: 'Terms of Service', path: '/terms', icon: FaFileContract },
  ]

  return (
    <main className="flex-1 bg-neutral-50/50">
      <SEO
        title="HTML Sitemap - Navigation Directory"
        description="Find all pages, articles, treatments, and services of Regain Wellness Physiotherapy Center, Coimbatore in our HTML Sitemap."
        keywords="sitemap regain wellness, website directory coimbatore, physiotherapy links, blog index"
        ogImage="/logo.svg"
      />

      {/* Header */}
      <section className="bg-gradient-to-br from-primary-800 to-primary-600 py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08),transparent_60%)] pointer-events-none" />
        <div className="container-max relative z-10 text-white">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-3 py-1 rounded-full text-xs font-semibold mb-4">
              <FaSitemap className="text-secondary-300" /> Site Directory
            </div>
            <h1 className="text-4xl font-bold tracking-tight mb-2">HTML Sitemap</h1>
            <p className="text-white/80 max-w-lg mx-auto text-base">Quick navigation links across all pages, services, and articles</p>
          </motion.div>
        </div>
      </section>

      {/* Directory Content */}
      <section className="section-padding">
        <div className="container-max max-w-5xl">
          <div className="grid md:grid-cols-2 gap-10">
            
            {/* Column 1: Main Pages & Legal */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl p-8 border border-neutral-100 shadow-clinic"
              >
                <h2 className="text-xl font-bold text-primary-500 mb-6 pb-2 border-b border-neutral-100 flex items-center gap-2">
                  Main Pages
                </h2>
                <div className="space-y-4">
                  {mainPages.map((page) => {
                    const Icon = page.icon
                    return (
                      <Link
                        key={page.name}
                        to={page.path}
                        className="flex items-start gap-4 p-3 rounded-2xl hover:bg-neutral-50 transition-all group"
                      >
                        <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-500 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-500 group-hover:text-white transition-all">
                          <Icon size={16} />
                        </div>
                        <div>
                          <p className="font-bold text-neutral-800 group-hover:text-primary-600 transition-colors text-sm">{page.name}</p>
                          <p className="text-xs text-neutral-500 mt-0.5">{page.desc}</p>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl p-8 border border-neutral-100 shadow-clinic"
              >
                <h2 className="text-xl font-bold text-primary-500 mb-6 pb-2 border-b border-neutral-100">
                  Legal Documents
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {legalPages.map((page) => {
                    const Icon = page.icon
                    return (
                      <Link
                        key={page.name}
                        to={page.path}
                        className="flex items-center gap-3 p-3 rounded-xl border border-neutral-100 hover:border-primary-100 hover:bg-neutral-50/50 transition-all group text-sm"
                      >
                        <Icon className="text-neutral-400 group-hover:text-primary-500 transition-colors" />
                        <span className="font-semibold text-neutral-700 group-hover:text-primary-600 transition-colors">{page.name}</span>
                      </Link>
                    )
                  })}
                </div>
              </motion.div>
            </div>

            {/* Column 2: Services & Blogs */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl p-8 border border-neutral-100 shadow-clinic"
              >
                <h2 className="text-xl font-bold text-primary-500 mb-6 pb-2 border-b border-neutral-100">
                  Treatments &amp; Services
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {servicesList.map((service) => (
                    <Link
                      key={service.name}
                      to={service.path}
                      className="flex items-center gap-2 p-2 text-sm text-neutral-600 hover:text-primary-500 transition-colors font-medium"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary-400 flex-shrink-0" />
                      {service.name}
                    </Link>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl p-8 border border-neutral-100 shadow-clinic"
              >
                <h2 className="text-xl font-bold text-primary-500 mb-6 pb-2 border-b border-neutral-100">
                  Blog Articles
                </h2>
                <div className="space-y-3">
                  {blogsList.map((blog) => (
                    <Link
                      key={blog.name}
                      to={blog.path}
                      className="block p-3 rounded-xl hover:bg-neutral-50 transition-all border border-neutral-50 hover:border-neutral-100 text-sm"
                    >
                      <p className="font-semibold text-neutral-800 hover:text-primary-600 transition-colors line-clamp-1">{blog.name}</p>
                    </Link>
                  ))}
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>
    </main>
  )
}

export default Sitemap
