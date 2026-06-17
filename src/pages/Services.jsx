import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  FaSearch, FaTimes, FaChevronDown, FaCheckCircle,
  FaArrowRight, FaCalendarAlt, FaQuoteLeft
} from 'react-icons/fa'
import CTASection from '../components/sections/CTASection'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import { SERVICES_CATEGORIES, SERVICES_DATA } from '../utils/servicesData'
import SEO from '../components/common/SEO'


const Services = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('pain') // 'pain', 'sports', 'recovery', 'wellness'
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('pain') // 'all', 'pain', 'sports', 'recovery', 'wellness'
  const [selectedService, setSelectedService] = useState(null)


  // Sync category filter dropdown with tabs
  const handleTabClick = (categoryId) => {
    setActiveTab(categoryId)
    setActiveCategoryFilter(categoryId)
  }

  const handleCategoryFilterChange = (val) => {
    setActiveCategoryFilter(val)
    if (val !== 'all') {
      setActiveTab(val)
    }
  }

  const handleClearFilters = () => {
    setSearchQuery('')
    setActiveCategoryFilter('all')
  }

  // Filter logic
  const filteredServices = SERVICES_DATA.filter((service) => {
    const matchesCategory =
      activeCategoryFilter === 'all' || service.category === activeCategoryFilter

    const matchesSearch =
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.benefits.some((b) => b.toLowerCase().includes(searchQuery.toLowerCase()))

    return matchesCategory && matchesSearch
  })

  // Get active category intro text
  const currentCategoryObj = SERVICES_CATEGORIES.find((cat) => cat.id === activeTab)

  return (
    <main className="flex-1 bg-neutral-50/50">
      <SEO
        title="Physiotherapy Services in Coimbatore"
        description="Explore our specialized physiotherapy treatments in Coimbatore. We offer expert solutions for back pain, sports injuries, neurological rehab, post-surgery recovery, and posture correction."
        keywords="physiotherapy services coimbatore, pain management coimbatore, sports injury rehab coimbatore, post surgery physiotherapy coimbatore, back pain treatment coimbatore, clinic treatments coimbatore"
        ogImage="/logo.svg"
      />
      {/* Section 1: Page Header */}
      <section className="bg-primary-500 py-[60px] px-10 text-center relative overflow-hidden">
        {/* Background glow decoration */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_70%)] pointer-events-none" />
        <div className="container-max relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight">
              Our Services
            </h1>
            <p className="text-lg text-accent-100 font-medium max-w-2xl mx-auto leading-relaxed">
              Comprehensive Treatment Solutions for Your Health
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section 2: Tab Navigation */}
      <div className="sticky top-16 md:top-20 z-40 bg-white border-b border-neutral-100 shadow-sm">
        <div className="container-max">
          <div className="flex overflow-x-auto md:overflow-x-visible snap-x snap-mandatory scrollbar-none -mb-[1px]">
            {SERVICES_CATEGORIES.map((cat) => {
              const isActive = activeCategoryFilter !== 'all' && activeTab === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => handleTabClick(cat.id)}
                  className={`snap-center min-w-[200px] md:min-w-0 flex-1 text-center py-4 px-5 font-semibold text-sm cursor-pointer whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'bg-primary-500 text-white border-b-[3px] border-secondary-500'
                      : 'bg-neutral-100/70 text-neutral-600 hover:bg-neutral-100 hover:text-primary-500 border-b-[3px] border-transparent'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <section className="py-12 md:py-16">
        <div className="container-max">
          {/* Section 4: Filter & Search Bar */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8 pb-6 border-b border-neutral-200/50">
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto items-stretch sm:items-center">
              {/* Search input */}
              <div className="relative flex-1 sm:w-64">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search services..."
                  className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-neutral-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-neutral-800 bg-white"
                />
                <FaSearch className="absolute left-3.5 top-3.5 w-3.5 h-3.5 text-neutral-400" />
              </div>

              {/* Category dropdown filter */}
              <div className="relative">
                <select
                  value={activeCategoryFilter}
                  onChange={(e) => handleCategoryFilterChange(e.target.value)}
                  className="w-full sm:w-56 pl-4 pr-10 py-2.5 text-sm rounded-xl border border-neutral-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none bg-white transition-all appearance-none cursor-pointer text-neutral-700 font-medium shadow-sm"
                >
                  <option value="all">All Categories</option>
                  <option value="pain">Pain Management</option>
                  <option value="sports">Sports Injuries</option>
                  <option value="recovery">Post-Surgery Recovery</option>
                  <option value="wellness">Wellness Programs</option>
                </select>
                <div className="absolute right-3.5 top-4 pointer-events-none text-neutral-500">
                  <FaChevronDown className="w-3 h-3" />
                </div>
              </div>
            </div>

            {/* Clear filters button */}
            {(searchQuery || activeCategoryFilter !== 'all') && (
              <button
                onClick={handleClearFilters}
                className="text-sm text-secondary-500 hover:text-secondary-600 font-bold flex items-center gap-1.5 transition-colors cursor-pointer self-start md:self-auto mt-2 md:mt-0"
              >
                <FaTimes className="w-3.5 h-3.5" /> Clear Filters
              </button>
            )}
          </div>

          {/* Section 3: Active Category Introduction Text */}
          {activeCategoryFilter !== 'all' && currentCategoryObj && !searchQuery && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={activeTab}
              className="bg-primary-50/40 border-l-4 border-primary-500 p-6 rounded-r-2xl mb-10"
            >
              <h2 className="text-lg font-bold text-primary-500 mb-2">
                {currentCategoryObj.label} Overview
              </h2>
              <p className="text-neutral-600 text-sm md:text-base leading-relaxed max-w-4xl">
                {currentCategoryObj.intro}
              </p>
            </motion.div>
          )}

          {/* Search Header Info */}
          {searchQuery && (
            <div className="mb-8 text-neutral-600 text-sm font-medium">
              Found <span className="text-primary-500 font-bold">{filteredServices.length}</span> results for "{searchQuery}"
              {activeCategoryFilter !== 'all' && (
                <span> in {currentCategoryObj?.label}</span>
              )}
            </div>
          )}

          {/* Service Cards Grid */}
          {filteredServices.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            >
              <AnimatePresence mode="popLayout">
                {filteredServices.map((service, index) => {
                  const Icon = service.icon
                  return (
                    <motion.div
                      layout
                      key={service.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: (index % 6) * 0.05, duration: 0.4 }}
                      className="bg-white border border-[#F5F5DC] rounded-xl p-5 hover:scale-[1.02] hover:shadow-card-hover hover:border-secondary-500 transition-all duration-300 flex flex-col justify-between cursor-pointer group"
                      onClick={() => setSelectedService(service)}
                    >
                      <div>
                        {/* Icon */}
                        <div className="text-secondary-500 mb-4 flex-shrink-0">
                          <Icon className="w-10 h-10" />
                        </div>

                        {/* Title */}
                        <h3 className="text-base font-bold text-primary-500 mb-2 group-hover:text-secondary-500 transition-colors">
                          {service.title}
                        </h3>

                        {/* Description */}
                        <p className="text-[13px] text-neutral-500 leading-relaxed mb-4 line-clamp-2">
                          {service.description}
                        </p>

                        {/* Benefits List */}
                        <ul className="space-y-2 mb-4 border-t border-neutral-100/60 pt-4">
                          {service.benefits.map((benefit) => (
                            <li key={benefit} className="flex items-start gap-2 text-[13px] text-neutral-600 font-medium">
                              <FaCheckCircle className="w-3.5 h-3.5 text-primary-500 flex-shrink-0 mt-0.5" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        {/* Testimonial Snippet */}
                        <div className="bg-neutral-50/70 rounded-xl p-3 mb-4 border border-neutral-100">
                          <p className="text-xs text-neutral-500 italic font-medium leading-relaxed">
                            "{service.testimonial.text}"
                          </p>
                          <p className="text-[10px] text-neutral-400 mt-1 font-bold text-right">
                            — {service.testimonial.author}
                          </p>
                        </div>

                        {/* Outlined Button */}
                        <button
                          type="button"
                          className="w-full text-[12px] font-bold text-secondary-500 border border-secondary-500 rounded-lg py-2.5 px-4 hover:bg-secondary-500 hover:text-white transition-all duration-200 uppercase tracking-wider cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedService(service)
                          }}
                        >
                          Know More
                        </button>
                      </div>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 bg-white rounded-3xl border border-neutral-100 p-8 shadow-sm max-w-md mx-auto"
            >
              <div className="text-neutral-300 mb-4 text-5xl">🔍</div>
              <h3 className="text-lg font-bold text-neutral-800 mb-1">No services found</h3>
              <p className="text-neutral-500 text-sm mb-6">
                We couldn't find any services matching your filters. Try clearing them or trying a different keyword.
              </p>
              <Button variant="primary" size="sm" onClick={handleClearFilters}>
                Clear Search & Filters
              </Button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Reusable CTA Section */}
      <CTASection />

      {/* Service Detail Modal */}
      <Modal
        isOpen={!!selectedService}
        onClose={() => setSelectedService(null)}
        title={selectedService?.title}
        size="md"
        footer={
          <div className="flex gap-3 w-full">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setSelectedService(null)}
            >
              Close
            </Button>
            <Button
              variant="secondary"
              className="flex-1"
              icon={<FaCalendarAlt className="w-4 h-4" />}
              onClick={() => {
                const serviceTitle = selectedService?.title
                setSelectedService(null)
                navigate('/contact', { state: { service: serviceTitle } })
              }}
            >
              Book Treatment
            </Button>
          </div>
        }
      >
        {selectedService && (
          <div className="space-y-6">
            {/* Category Tag */}
            <span className="inline-block bg-primary-50 text-primary-600 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
              {SERVICES_CATEGORIES.find((c) => c.id === selectedService.category)?.label}
            </span>

            {/* Description */}
            <div>
              <h4 className="text-sm font-bold text-neutral-800 mb-2 uppercase tracking-wide">
                Treatment Description
              </h4>
              <p className="text-neutral-600 text-sm leading-relaxed">
                Our expert physiotherapists offer comprehensive, evidence-based {selectedService.title.toLowerCase()}. This individualized recovery plan is designed specifically to help you overcome symptoms and restore optimal bodily function.
              </p>
            </div>

            {/* Key Benefits */}
            <div>
              <h4 className="text-sm font-bold text-neutral-800 mb-2.5 uppercase tracking-wide">
                Expected Benefits
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedService.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-2 text-sm text-neutral-700 font-medium">
                    <FaCheckCircle className="w-4 h-4 text-primary-500 flex-shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Client Testimonial */}
            <div className="bg-accent-100/30 border border-primary-100/30 rounded-2xl p-5 relative">
              <FaQuoteLeft className="absolute top-4 right-4 text-primary-200/50 w-6 h-6" />
              <h4 className="text-xs font-bold text-primary-500 mb-2 uppercase tracking-wider">
                Patient Feedback
              </h4>
              <blockquote className="text-neutral-700 text-sm italic leading-relaxed">
                "{selectedService.testimonial.text}"
              </blockquote>
              <cite className="block text-xs font-bold text-neutral-500 mt-2 not-italic text-right">
                — {selectedService.testimonial.author}
              </cite>
            </div>
          </div>
        )}
      </Modal>
    </main>
  )
}

export default Services
