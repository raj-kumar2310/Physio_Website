import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Reusable SEO component to dynamically manage document head meta tags
 * for better search engine optimization and social sharing.
 */
const SEO = ({ title, description, keywords, ogImage }) => {
  const location = useLocation()

  useEffect(() => {
    const defaultTitle = 'Regain Wellness Physiotherapy Center – Coimbatore'
    const finalTitle = title ? `${title} | Regain Wellness Physiotherapy Center` : defaultTitle
    
    // Update document title
    document.title = finalTitle

    // Helper to update or create a meta tag
    const updateMetaTag = (attrName, attrValue, contentValue) => {
      if (!contentValue) return
      let element = document.querySelector(`meta[${attrName}="${attrValue}"]`)
      if (element) {
        element.setAttribute('content', contentValue)
      } else {
        element = document.createElement('meta')
        element.setAttribute(attrName, attrValue)
        element.setAttribute('content', contentValue)
        document.head.appendChild(element)
      }
    }

    // Primary Meta Tags
    updateMetaTag('name', 'description', description)
    updateMetaTag('name', 'keywords', keywords)

    // Open Graph / Facebook
    const currentUrl = `https://regainwellness.com${location.pathname}${location.search}`
    updateMetaTag('property', 'og:url', currentUrl)
    updateMetaTag('property', 'og:title', finalTitle)
    updateMetaTag('property', 'og:description', description)
    if (ogImage) {
      const absoluteOgImage = ogImage.startsWith('http')
        ? ogImage
        : `https://regainwellness.com${ogImage}`
      updateMetaTag('property', 'og:image', absoluteOgImage)
    }

    // Twitter Card
    updateMetaTag('name', 'twitter:title', finalTitle)
    updateMetaTag('name', 'twitter:description', description)
    if (ogImage) {
      const absoluteOgImage = ogImage.startsWith('http')
        ? ogImage
        : `https://regainwellness.com${ogImage}`
      updateMetaTag('name', 'twitter:image', absoluteOgImage)
    }

    // Canonical Link
    let canonicalLink = document.querySelector('link[rel="canonical"]')
    if (canonicalLink) {
      canonicalLink.setAttribute('href', currentUrl)
    } else {
      canonicalLink = document.createElement('link')
      canonicalLink.setAttribute('rel', 'canonical')
      canonicalLink.setAttribute('href', currentUrl)
      document.head.appendChild(canonicalLink)
    }
  }, [title, description, keywords, ogImage, location.pathname, location.search])

  return null
}

export default SEO
