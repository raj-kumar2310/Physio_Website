import { motion } from 'framer-motion'
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa'
import { CLINIC } from '../../utils/constants'

const FloatingContact = () => {
  // Extract numbers only for links
  const callNumber = CLINIC.phone.replace(/[^0-9+]/g, '')
  const waNumber = CLINIC.phone.replace(/[^0-9]/g, '')

  return (
    <motion.div
      initial={{ x: '100%', opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200, damping: 20 }}
      className="fixed top-1/2 -translate-y-1/2 right-0 z-50 flex flex-col gap-4 bg-white/95 backdrop-blur-sm p-3 rounded-l-2xl shadow-[-4px_0_15px_rgba(0,0,0,0.08)] border border-neutral-100 border-r-0"
    >
      {/* Call Button */}
      <a
        href={`tel:${callNumber}`}
        className="w-12 h-12 rounded-full bg-[#0A6B6B] text-white flex items-center justify-center hover:bg-[#063030] hover:scale-110 transition-all shadow-md group relative"
        aria-label="Call Us"
      >
        <FaPhoneAlt className="w-5 h-5 group-hover:rotate-12 transition-transform" />
        
        {/* Tooltip */}
        <span className="absolute right-full mr-4 bg-neutral-800 text-white text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap">
          Call Us
          <span className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 bg-neutral-800 rotate-45" />
        </span>
      </a>

      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${waNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-full bg-[#0A6B6B] text-white flex items-center justify-center hover:bg-[#063030] hover:scale-110 transition-all shadow-md group relative"
        aria-label="WhatsApp Us"
      >
        <FaWhatsapp className="w-6 h-6 group-hover:rotate-12 transition-transform" />
        
        {/* Tooltip */}
        <span className="absolute right-full mr-4 bg-neutral-800 text-white text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap">
          WhatsApp
          <span className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 bg-neutral-800 rotate-45" />
        </span>
      </a>
    </motion.div>
  )
}

export default FloatingContact
