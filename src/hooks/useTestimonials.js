import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../utils/supabase'
import { TESTIMONIALS } from '../utils/constants'

/**
 * Hook for fetching testimonials from Supabase with local fallback
 */
export const useTestimonials = () => {
  const [testimonials, setTestimonials] = useState(TESTIMONIALS)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchTestimonials = useCallback(async () => {
    try {
      setIsLoading(true)
      const { data, error: fetchError } = await supabase
        .from('testimonials')
        .select('*')
        .eq('approved', true)
        .order('created_at', { ascending: false })
        .limit(10)

      if (fetchError) throw fetchError

      // Use DB data if available, fallback to static
      if (data && data.length > 0) {
        setTestimonials(data)
      }
    } catch (err) {
      // Silently fall back to static testimonials
      console.warn('Using static testimonials:', err.message)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const submitTestimonial = useCallback(async (testimonialData) => {
    try {
      const { error: submitError } = await supabase
        .from('testimonials')
        .insert([{ ...testimonialData, approved: false }])

      if (submitError) throw submitError
      return { success: true }
    } catch (err) {
      return { success: false, error: err.message }
    }
  }, [])

  useEffect(() => {
    fetchTestimonials()
  }, [fetchTestimonials])

  return {
    testimonials,
    isLoading,
    error,
    submitTestimonial,
  }
}

export default useTestimonials
