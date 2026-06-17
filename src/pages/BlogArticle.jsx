import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaArrowLeft, FaClock, FaCalendarAlt, FaTag } from 'react-icons/fa'
import { useBlogs, STATIC_BLOGS } from '../hooks/useBlogs'
import { formatDate } from '../utils/formatters'
import CTASection from '../components/sections/CTASection'
import SEO from '../components/common/SEO'


const BlogArticle = () => {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [article, setArticle] = useState(null)
  const [related, setRelated] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const found = STATIC_BLOGS.find((b) => b.slug === slug)
    if (found) {
      setArticle(found)
      setRelated(STATIC_BLOGS.filter((b) => b.id !== found.id).slice(0, 3))
    } else {
      navigate('/blog', { replace: true })
    }
    setIsLoading(false)
  }, [slug, navigate])

  if (isLoading) {
    return (
      <div className="container-max py-20 animate-pulse space-y-4 max-w-3xl mx-auto">
        <div className="h-8 bg-neutral-200 rounded w-3/4" />
        <div className="h-4 bg-neutral-200 rounded w-1/3" />
        <div className="h-64 bg-neutral-200 rounded-2xl mt-6" />
        {[1, 2, 3].map((i) => <div key={i} className="h-4 bg-neutral-200 rounded" />)}
      </div>
    )
  }

  if (!article) return null

  // Parse markdown-like content
  const renderContent = (content) =>
    content.trim().split('\n').map((line, i) => {
      if (line.startsWith('## '))
        return <h2 key={i} className="text-2xl font-bold text-neutral-800 mt-10 mb-3">{line.slice(3)}</h2>
      if (line.startsWith('### '))
        return <h3 key={i} className="text-lg font-bold text-neutral-700 mt-6 mb-2">{line.slice(4)}</h3>
      if (line.startsWith('- '))
        return <li key={i} className="ml-5 list-disc text-neutral-600 leading-relaxed">{line.slice(2)}</li>
      if (line.startsWith('**') && line.endsWith('**'))
        return <p key={i} className="font-semibold text-neutral-800 bg-primary-50 border-l-4 border-primary-500 pl-4 py-2 rounded-r-lg mt-4">{line.slice(2, -2)}</p>
      if (line.trim())
        return <p key={i} className="text-neutral-600 leading-relaxed">{line}</p>
      return <br key={i} />
    })

  return (
    <main className="flex-1 bg-neutral-50">
      <SEO
        title={article.title}
        description={article.excerpt}
        keywords={`${article.category.toLowerCase()}, physiotherapy coimbatore, regain wellness blog, ${article.title.toLowerCase().replace(/[^a-zA-Z0-9 ]/g, '').split(' ').filter(x => x.length > 2).join(', ')}`}
        ogImage={article.image}
      />

      {/* ── Hero image banner ─── */}
      {article.image && (
        <div className="relative h-72 md:h-96 overflow-hidden">
          <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute bottom-8 left-0 right-0 container-max">
            <span className="inline-block bg-secondary-500 text-white text-xs font-bold px-3 py-1.5 rounded-full mb-3">
              {article.category}
            </span>
            <h1 className="text-2xl md:text-4xl font-bold text-white leading-snug max-w-3xl drop-shadow-lg">
              {article.title}
            </h1>
          </div>
        </div>
      )}

      <div className="container-max py-10 md:py-14">
        {/* Back link */}
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-neutral-500 hover:text-primary-500 transition-colors mb-8 text-sm font-medium"
        >
          <FaArrowLeft className="w-3 h-3" /> Back to Blog
        </Link>

        <div className="grid lg:grid-cols-[1fr_320px] gap-10 items-start">
          {/* ── Article body ── */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl shadow-clinic p-8 md:p-12"
          >
            {/* Meta */}
            <div className="flex flex-wrap gap-4 text-sm text-neutral-400 mb-6 pb-6 border-b border-neutral-100">
              <span className="flex items-center gap-1.5 text-primary-500 font-semibold">
                <FaTag className="w-3 h-3" /> {article.category}
              </span>
              <span className="flex items-center gap-1.5">
                <FaCalendarAlt className="w-3 h-3" /> {formatDate(article.created_at)}
              </span>
              <span className="flex items-center gap-1.5">
                <FaClock className="w-3 h-3" /> {article.readMins} min read
              </span>
            </div>

            {/* Title (if no hero image) */}
            {!article.image && (
              <h1 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-8 leading-tight">{article.title}</h1>
            )}

            {/* Content */}
            <div className="space-y-4">
              {renderContent(article.content || '')}
            </div>

            {/* Author card */}
            <div className="mt-12 pt-8 border-t border-neutral-100 flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#0A6B6B] to-[#0d8a6e] flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                M
              </div>
              <div>
                <p className="font-bold text-neutral-800">Dr. Mohammed Irshath</p>
                <p className="text-neutral-500 text-sm">BPT, MIAP · Chief Physiotherapist, Regain Wellness</p>
              </div>
            </div>
          </motion.article>

          {/* ── Sidebar: Related posts ── */}
          <aside className="space-y-5">
            <h3 className="font-bold text-neutral-700 text-sm uppercase tracking-wider">Related Articles</h3>
            {related.map((b) => (
              <Link key={b.id} to={`/blog/${b.slug}`} className="group flex gap-4 bg-white rounded-2xl p-4 shadow-clinic hover:shadow-card-hover transition-all border border-neutral-100 hover:border-primary-100">
                <img src={b.image} alt={b.title} className="w-20 h-16 object-cover rounded-xl flex-shrink-0 group-hover:scale-105 transition-transform duration-300" />
                <div>
                  <span className="text-[10px] font-bold text-secondary-500 uppercase">{b.category}</span>
                  <p className="text-sm font-semibold text-neutral-800 group-hover:text-primary-600 transition-colors leading-snug mt-0.5 line-clamp-2">{b.title}</p>
                  <p className="text-xs text-neutral-400 mt-1 flex items-center gap-1"><FaClock className="w-2.5 h-2.5" /> {b.readMins} min read</p>
                </div>
              </Link>
            ))}
          </aside>
        </div>
      </div>

      <CTASection
        title="Need Expert Physiotherapy Advice?"
        subtitle="Our certified physiotherapists are here to help you recover and thrive."
      />
    </main>
  )
}

export default BlogArticle
