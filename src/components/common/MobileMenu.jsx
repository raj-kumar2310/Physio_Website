import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes, FaPhone } from 'react-icons/fa'
import { NAV_LINKS, CLINIC } from '../../utils/constants'
import Button from '../ui/Button'

/**
 * Mobile slide-in navigation menu
 */
const MobileMenu = ({ isOpen, onClose }) => {
  const location = useLocation()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 h-full w-72 bg-white shadow-2xl z-50 lg:hidden flex flex-col"
            aria-label="Mobile navigation"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-neutral-100">
              <div className="text-primary-600 font-bold text-lg">Menu</div>
              <button
                onClick={onClose}
                className="p-2 text-neutral-500 hover:text-neutral-700 hover:bg-neutral-100 rounded-lg transition-colors"
                aria-label="Close menu"
              >
                <FaTimes className="w-5 h-5" />
              </button>
            </div>

            {/* Links */}
            <nav className="flex-1 p-4 space-y-1">
              {NAV_LINKS.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    to={link.path}
                    onClick={onClose}
                    className={`flex items-center px-4 py-3 rounded-xl font-medium transition-colors ${
                      location.pathname === link.path
                        ? 'bg-primary-50 text-primary-600'
                        : 'text-neutral-700 hover:bg-neutral-50 hover:text-primary-500'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Footer CTA */}
            <div className="p-4 border-t border-neutral-100 space-y-3">
              <Link to="/contact" onClick={onClose}>
                <Button variant="primary" className="w-full justify-center">
                  Book Appointment
                </Button>
              </Link>
              <a
                href={`tel:${CLINIC.phone}`}
                className="flex items-center justify-center gap-2 py-3 text-secondary-500 font-semibold text-sm"
              >
                <FaPhone className="w-4 h-4" />
                {CLINIC.phone}
              </a>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

export default MobileMenu
