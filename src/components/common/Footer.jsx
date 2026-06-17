import { Link } from 'react-router-dom'
import {
  FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube, FaTwitter,
  FaPhone, FaWhatsapp
} from 'react-icons/fa'
import { CLINIC } from '../../utils/constants'

const Footer = () => {
  const callNumber = CLINIC.phone.replace(/[^0-9+]/g, '')
  const waNumber = CLINIC.phone.replace(/[^0-9]/g, '')
  const callNumber2 = CLINIC.phone2 ? CLINIC.phone2.replace(/[^0-9+]/g, '') : ''

  return (
    <footer className="bg-[#054545] text-white pt-16 pb-6">
      <div className="container-max mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top 4-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[30px] mb-12">
          
          {/* Column 1: About */}
          <div className="p-[20px] pl-0">
            <h3 className="text-[16px] font-semibold mb-6 text-white">About Regain Wellness</h3>
            <p className="text-[13px] font-normal leading-relaxed text-[#F5F5DC] mb-6">
              Expert physiotherapy care dedicated to restoring movement and rebuilding lives. 
              We combine evidence-based practices with compassionate care to help you 
              achieve your health and wellness goals.
            </p>
            <div className="flex items-center space-x-3">
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FF6B35] hover:text-white transition-colors" aria-label="Facebook">
                <FaFacebookF size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FF6B35] hover:text-white transition-colors" aria-label="Instagram">
                <FaInstagram size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FF6B35] hover:text-white transition-colors" aria-label="LinkedIn">
                <FaLinkedinIn size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FF6B35] hover:text-white transition-colors" aria-label="YouTube">
                <FaYoutube size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FF6B35] hover:text-white transition-colors" aria-label="Twitter">
                <FaTwitter size={14} />
              </a>
            </div>
          </div>

          {/* Column 2: Services */}
          <div className="p-[20px] pl-0 md:pl-[20px]">
            <h3 className="text-[16px] font-semibold mb-6 text-white">Our Services</h3>
            <ul className="space-y-3">
              {[
                { name: 'Pain Management', path: '/services#pain-management' },
                { name: 'Sports Injuries', path: '/services#sports-rehab' },
                { name: 'Post-Surgery Recovery', path: '/services#post-surgery' },
                { name: 'Wellness Programs', path: '/services' },
                { name: 'Book Appointment', path: '/contact' },
                { name: 'FAQs', path: '/faq' },
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-[13px] text-[#F5F5DC] hover:text-[#FF6B35] transition-colors block">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="p-[20px] pl-0 lg:pl-[20px]">
            <h3 className="text-[16px] font-semibold mb-6 text-white">Contact Info</h3>
            <div className="space-y-4 text-[13px] text-[#F5F5DC]">
              <div>
                <p className="font-semibold text-white mb-1">Kuniyamuthur Branch:</p>
                <p>Kuniyamuthur,<br/>Coimbatore, Tamil Nadu 641008</p>
              </div>
              <div>
                <p className="mb-1"><span className="font-semibold text-white">Phone:</span> {CLINIC.phone}</p>
                {CLINIC.phone2 && (
                  <p className="mb-1"><span className="font-semibold text-white">Alt Phone:</span> {CLINIC.phone2}</p>
                )}
                <div className="flex flex-wrap items-center gap-3 mt-2">
                  <a
                    href={`tel:${callNumber}`}
                    className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-[#FF6B35] text-[#F5F5DC] hover:text-white text-[12px] font-semibold px-3 py-1.5 rounded-full transition-all"
                    aria-label="Call Us"
                  >
                    <FaPhone size={11} /> Call 1
                  </a>
                  {CLINIC.phone2 && (
                    <a
                      href={`tel:${callNumber2}`}
                      className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-[#FF6B35] text-[#F5F5DC] hover:text-white text-[12px] font-semibold px-3 py-1.5 rounded-full transition-all"
                      aria-label="Call Alt"
                    >
                      <FaPhone size={11} /> Call 2
                    </a>
                  )}
                  <a
                    href={`https://wa.me/${waNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-green-500 text-[#F5F5DC] hover:text-white text-[12px] font-semibold px-3 py-1.5 rounded-full transition-all"
                    aria-label="WhatsApp Us"
                  >
                    <FaWhatsapp size={13} /> WhatsApp
                  </a>
                </div>
                <p className="mt-2"><span className="font-semibold text-white">Email:</span> {CLINIC.email}</p>
              </div>
              <div>
                <p className="font-semibold text-white mb-1">Hours:</p>
                <p>{CLINIC.hours.weekdays}</p>
                <p>{CLINIC.hours.sunday}</p>
              </div>
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div className="p-[20px] pl-0 lg:pl-[20px]">
            <h3 className="text-[16px] font-semibold mb-6 text-white">Stay Updated</h3>
            <p className="text-[13px] text-[#F5F5DC] mb-4">
              Subscribe to our health tips and updates
            </p>
            <form className="flex flex-col space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-white/10 border border-white/20 text-white text-[13px] px-4 py-2.5 rounded focus:outline-none focus:border-[#FF6B35] transition-colors placeholder:text-white/50 w-full"
                required
              />
              <button
                type="submit"
                className="bg-[#FF6B35] text-white text-[13px] font-medium py-2.5 px-4 rounded hover:bg-[#e65a26] transition-colors w-full"
              >
                Subscribe
              </button>
            </form>
            <p className="text-[11px] text-[#F5F5DC]/70 mt-3">
              We respect your privacy
            </p>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[13px] text-[#F5F5DC]">
          <p>© 2026 Regain Wellness Physiotherapy Center. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <Link to="/privacy" className="hover:text-[#FF6B35] transition-colors">Privacy Policy</Link>
            <span className="hidden sm:inline">|</span>
            <Link to="/terms" className="hover:text-[#FF6B35] transition-colors">Terms of Service</Link>
            <span className="hidden sm:inline">|</span>
            <Link to="/sitemap" className="hover:text-[#FF6B35] transition-colors">Sitemap</Link>
          </div>
          <p>Designed & Developed with ❤️</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
