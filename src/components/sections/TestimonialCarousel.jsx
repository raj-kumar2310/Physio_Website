import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaChevronLeft, FaChevronRight, FaStar, FaQuoteLeft } from 'react-icons/fa'
import { getInitials } from '../../utils/formatters'

/**
 * Auto-advancing testimonial carousel
 * @param {{ testimonials: Array }} props
 */
const TestimonialCarousel = ({ testimonials = [] }) => {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const [isPaused, setIsPaused] = useState(false)

  const count = testimonials.length

  const goTo = useCallback(
    (index, dir = 1) => {
      setDirection(dir)
      setCurrent((index + count) % count)
    },
    [count]
  )

  const prev = () => goTo(current - 1, -1)
  const next = useCallback(() => goTo(current + 1, 1), [current, goTo])

  useEffect(() => {
    if (isPaused || count <= 1) return
    const interval = setInterval(next, 5000)
    return () => clearInterval(interval)
  }, [next, isPaused, count])

  if (!count) return null

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
  }

  const t = testimonials[current]

  return (
    <div
      className="relative max-w-3xl mx-auto"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Testimonial Card */}
      <div className="relative overflow-hidden rounded-3xl bg-white shadow-card-hover p-8 md:p-12 min-h-[280px] flex flex-col justify-between">
        {/* Quote Icon */}
        <FaQuoteLeft className="absolute top-8 right-8 w-10 h-10 text-primary-100" />

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {/* Stars */}
            <div className="flex gap-1 mb-5">
              {Array.from({ length: t.rating }).map((_, i) => (
                <FaStar key={i} className="w-5 h-5 text-secondary-500" />
              ))}
            </div>

            {/* Text */}
            <blockquote className="text-neutral-700 text-lg leading-relaxed mb-6 italic">
              "{t.text}"
            </blockquote>

            {/* Author */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-brand flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                {getInitials(t.name)}
              </div>
              <div>
                <p className="font-bold text-neutral-800">{t.name}</p>
                <p className="text-neutral-500 text-sm">{t.location} · {t.treatment}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          onClick={prev}
          aria-label="Previous testimonial"
          className="w-10 h-10 rounded-full border-2 border-primary-200 text-primary-500 hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all duration-200 flex items-center justify-center"
        >
          <FaChevronLeft className="w-4 h-4" />
        </button>

        {/* Dots */}
        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i, i > current ? 1 : -1)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === current
                  ? 'w-8 h-2.5 bg-primary-500'
                  : 'w-2.5 h-2.5 bg-neutral-200 hover:bg-primary-300'
              }`}
            />
          ))}
        </div>

        <button
          onClick={next}
          aria-label="Next testimonial"
          className="w-10 h-10 rounded-full border-2 border-primary-200 text-primary-500 hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all duration-200 flex items-center justify-center"
        >
          <FaChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

export default TestimonialCarousel
