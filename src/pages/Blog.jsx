import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useBlogs } from '../hooks/useBlogs'
import { formatDate } from '../utils/formatters'
import { FaClock, FaArrowRight, FaSearch, FaTag } from 'react-icons/fa'
import SEO from '../components/common/SEO'


const CATEGORIES = ['All', 'Pain Management', 'Sports Rehab', 'Neurological', 'Workplace Health', 'Orthopedic', 'Pediatric']

const Blog = () => {
  const { blogs } = useBlogs()
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')


  const filtered = blogs.filter((b) => {
    const matchCat = activeCategory === 'All' || b.category === activeCategory
    const matchSearch =
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.excerpt.toLowerCase().includes(search.toLowerCase()) ||
      b.category.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  const [featured, ...rest] = filtered

  return (
    <main className="flex-1">
      <SEO
        title="Physiotherapy & Health Tips Blog"
        description="Read the latest health tips, rehabilitation exercises, sports injury recovery guides, and posture correction advice from the specialists at Regain Wellness in Coimbatore."
        keywords="physiotherapy blog coimbatore, back pain exercises blog, sports rehab tips, stroke recovery blog, posture improvement tips"
        ogImage="/logo.svg"
      />

      {/* ── Hero Banner ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#063030] via-[#0A6B6B] to-[#0d8a6e] py-24 md:py-32">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-secondary-500/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl pointer-events-none" />
        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '32px 32px' }}
        />

        <div className="container-max relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur border border-white/25 text-white text-xs font-semibold px-4 py-2 rounded-full mb-6">
              <FaTag className="w-3 h-3 text-secondary-300" /> Expert Insights & Recovery Guides
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-5 leading-tight">
              Health &amp; Wellness <span className="text-secondary-300">Blog</span>
            </h1>
            <p className="text-white/75 text-lg max-w-2xl mx-auto mb-10">
              Evidence-based tips, recovery guides, and physiotherapy insights from our expert clinical team.
            </p>

            {/* Search bar */}
            <div className="relative max-w-lg mx-auto">
              <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-white/50 w-4 h-4" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles, topics, categories…"
                className="w-full pl-12 pr-5 py-4 rounded-2xl bg-white/10 border border-white/25 text-white placeholder-white/50 focus:outline-none focus:bg-white/20 focus:border-white/50 transition-all text-sm backdrop-blur-sm"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Category Filters ─────────────────────────────────────────────────── */}
      <section className="bg-white border-b border-neutral-100 sticky top-0 z-30 shadow-sm">
        <div className="container-max">
          <div className="flex gap-2 overflow-x-auto py-4 scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-[#0A6B6B] text-white shadow-md'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Blog Content ─────────────────────────────────────────────────────── */}
      <section className="section-padding bg-neutral-50">
        <div className="container-max">

          {filtered.length === 0 ? (
            <div className="text-center py-24 text-neutral-400">
              <p className="text-5xl mb-4">🔍</p>
              <p className="text-xl font-semibold">No articles found for "{search}"</p>
              <p className="text-sm mt-2">Try a different keyword or category.</p>
            </div>
          ) : (
            <>
              {/* Featured post (first card — large) */}
              {featured && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="mb-12"
                >
                  <Link to={`/blog/${featured.slug}`} className="group block">
                    <div className="grid md:grid-cols-2 rounded-3xl overflow-hidden shadow-card-hover bg-white border border-neutral-100 hover:border-primary-200 transition-all duration-300">
                      {/* Image */}
                      <div className="relative h-64 md:h-auto overflow-hidden">
                        <img
                          src={featured.image}
                          alt={featured.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />
                        <span className="absolute top-4 left-4 bg-secondary-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
                          {featured.category}
                        </span>
                        <span className="absolute top-4 right-4 bg-[#0A6B6B] text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow">
                          Featured
                        </span>
                      </div>

                      {/* Content */}
                      <div className="p-8 md:p-10 flex flex-col justify-center">
                        <div className="flex items-center gap-3 text-neutral-400 text-xs mb-4">
                          <span className="flex items-center gap-1.5">
                            <FaClock className="w-3 h-3" /> {featured.readMins} min read
                          </span>
                          <span>·</span>
                          <span>{formatDate(featured.created_at)}</span>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold text-neutral-800 group-hover:text-primary-600 transition-colors leading-snug mb-4">
                          {featured.title}
                        </h2>
                        <p className="text-neutral-500 leading-relaxed mb-6 text-sm md:text-base">
                          {featured.excerpt}
                        </p>
                        <span className="inline-flex items-center gap-2 text-primary-500 font-semibold group-hover:gap-4 transition-all duration-200">
                          Read Full Article <FaArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )}

              {/* Rest of posts — 3-column grid */}
              {rest.length > 0 && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {rest.map((blog, i) => (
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
                            <span>·</span>
                            <span>{formatDate(blog.created_at)}</span>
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
              )}
            </>
          )}
        </div>
      </section>

      {/* ── Newsletter CTA ───────────────────────────────────────────────────── */}
      <section className="section-padding bg-gradient-to-br from-[#0A6B6B] to-[#063030]">
        <div className="container-max text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Get Expert Tips in Your Inbox
            </h2>
            <p className="text-white/70 mb-8 max-w-xl mx-auto">
              Join thousands of patients receiving our free monthly physiotherapy guides and wellness tips.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-5 py-3.5 rounded-xl bg-white/10 border border-white/25 text-white placeholder-white/50 focus:outline-none focus:bg-white/20 transition-all text-sm"
              />
              <button className="px-6 py-3.5 bg-secondary-500 hover:bg-secondary-600 text-white font-semibold rounded-xl transition-colors flex-shrink-0">
                Subscribe Free
              </button>
            </div>
            <p className="text-white/40 text-xs mt-3">No spam. Unsubscribe anytime.</p>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

export default Blog
