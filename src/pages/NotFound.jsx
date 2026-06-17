import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaHome, FaArrowLeft } from 'react-icons/fa'
import Button from '../components/ui/Button'
import SEO from '../components/common/SEO'


const NotFound = () => {
  return (
    <main className="min-h-screen bg-gradient-to-br from-primary-800 to-primary-600 flex items-center justify-center p-4">
      <SEO
        title="Page Not Found"
        description="The page you are looking for does not exist on Regain Wellness Physiotherapy Center."
        keywords="404 page not found"
        ogImage="/logo.svg"
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        {/* 404 */}
        <div className="text-[120px] font-bold text-white/10 leading-none select-none mb-2">
          404
        </div>
        <div className="w-20 h-20 bg-secondary-500 rounded-2xl flex items-center justify-center mx-auto mb-6 -mt-12 shadow-orange">
          <span className="text-3xl">🔍</span>
        </div>
        <h1 className="text-3xl font-bold text-white mb-3">Page Not Found</h1>
        <p className="text-white/70 mb-8 leading-relaxed">
          Oops! The page you're looking for doesn't exist. It may have been moved or deleted.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/">
            <Button variant="secondary" size="lg" icon={<FaHome className="w-4 h-4" />}>
              Go Home
            </Button>
          </Link>
          <button onClick={() => window.history.back()}>
            <Button variant="white" size="lg" icon={<FaArrowLeft className="w-4 h-4" />}>
              Go Back
            </Button>
          </button>
        </div>
      </motion.div>
    </main>
  )
}

export default NotFound
