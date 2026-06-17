import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaArrowRight, FaRunning, FaBone, FaBrain, FaChild, FaHeartbeat, FaShieldAlt } from 'react-icons/fa'

import svcSportsRehab  from '../../assets/svc_sports_rehab.webp'
import svcOrthoPhysio  from '../../assets/svc_ortho_physio.webp'
import svcNeuroRehab   from '../../assets/svc_neuro_rehab.webp'
import svcPediatric    from '../../assets/svc_pediatric.webp'
import svcPostSurgery  from '../../assets/svc_post_surgery.webp'
import svcPainMgmt     from '../../assets/svc_pain_mgmt.webp'

const iconMap = { FaRunning, FaBone, FaBrain, FaChild, FaHeartbeat, FaShieldAlt }

const imageMap = {
  'sports-rehab':    svcSportsRehab,
  'ortho-physio':    svcOrthoPhysio,
  'neuro-rehab':     svcNeuroRehab,
  'pediatric':       svcPediatric,
  'post-surgery':    svcPostSurgery,
  'pain-management': svcPainMgmt,
}

/**
 * ServiceCard — image-background card with hover reveal, unique design
 */
const ServiceCard = ({ service, index = 0 }) => {
  const Icon = iconMap[service.icon] || FaHeartbeat
  const bgImage = imageMap[service.id]

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.55, ease: 'easeOut' }}
      className="group"
    >
      <Link to={`/services#${service.id}`} className="block h-full">
        <div className="relative h-72 rounded-2xl overflow-hidden shadow-lg cursor-pointer">

          {/* Background Image */}
          <img
            src={bgImage}
            alt={service.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
          />

          {/* Gradient overlay — stronger at bottom, lightens on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 group-hover:from-[#0A6B6B]/85 group-hover:via-[#0A6B6B]/40 group-hover:to-transparent transition-all duration-500" />

          {/* Icon pill — top right */}
          <div className="absolute top-4 right-4 w-11 h-11 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center transition-all duration-300 group-hover:bg-secondary-500 group-hover:border-secondary-400">
            <Icon className="w-5 h-5 text-white" />
          </div>

          {/* Bottom content */}
          <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-400">
            <h3 className="text-lg font-bold text-white mb-1 drop-shadow">
              {service.title}
            </h3>

            {/* Description — slides up on hover */}
            <p className="text-white/75 text-sm leading-relaxed mb-3 opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-20 transition-all duration-500 overflow-hidden">
              {service.shortDesc}
            </p>

            <span className="inline-flex items-center gap-1.5 text-secondary-300 text-sm font-semibold group-hover:gap-3 transition-all duration-200">
              Learn more <FaArrowRight className="w-3 h-3" />
            </span>
          </div>

          {/* Subtle teal bottom border accent */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0A6B6B] to-secondary-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
        </div>
      </Link>
    </motion.div>
  )
}

export default ServiceCard
