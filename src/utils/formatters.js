/**
 * Format a date to a readable string
 * @param {string|Date} date
 * @param {Intl.DateTimeFormatOptions} options
 */
export const formatDate = (date, options = {}) => {
  const defaultOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    ...options,
  }
  return new Intl.DateTimeFormat('en-IN', defaultOptions).format(new Date(date))
}

/**
 * Format a phone number for display
 * @param {string} phone
 */
export const formatPhone = (phone) => {
  return phone.replace(/(\+91)(\d{5})(\d{5})/, '$1 $2 $3')
}

/**
 * Truncate text to a specified length
 * @param {string} text
 * @param {number} maxLength
 */
export const truncateText = (text, maxLength = 150) => {
  if (!text || text.length <= maxLength) return text
  return text.substring(0, maxLength).trim() + '...'
}

/**
 * Generate initials from a full name
 * @param {string} name
 */
export const getInitials = (name) => {
  if (!name) return '?'
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

/**
 * Format a slug from a string
 * @param {string} str
 */
export const toSlug = (str) => {
  return str
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/**
 * Format currency in INR
 * @param {number} amount
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
  }).format(amount)
}

/**
 * Calculate reading time for blog articles
 * @param {string} content
 */
export const readingTime = (content) => {
  const wordsPerMinute = 200
  const wordCount = content?.split(/\s+/).length || 0
  const minutes = Math.ceil(wordCount / wordsPerMinute)
  return `${minutes} min read`
}
