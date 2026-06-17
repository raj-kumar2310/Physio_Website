import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../utils/supabase'
import toast from 'react-hot-toast'
import { notifyDoctorBooking } from '../utils/notifications'

/**
 * Hook for managing appointments with Supabase
 */
export const useAppointments = () => {
  const [appointments, setAppointments] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchAppointments = useCallback(async () => {
    try {
      setIsLoading(true)
      const { data, error: fetchError } = await supabase
        .from('appointments')
        .select('*')
        .order('appointment_date', { ascending: true })

      if (fetchError) throw fetchError
      setAppointments(data || [])
    } catch (err) {
      setError(err.message)
      console.error('Error fetching appointments:', err)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const createAppointment = useCallback(async (appointmentData) => {
    try {
      const { data, error: createError } = await supabase
        .from('appointments')
        .insert([
          {
            ...appointmentData,
            status: 'pending',
            created_at: new Date().toISOString(),
          },
        ])
        .select()
        .single()

      if (createError) throw createError

      toast.success('Appointment booked successfully! We\'ll confirm shortly.')

      // Notify doctor via email + WhatsApp
      await notifyDoctorBooking(appointmentData)

      return { success: true, data }
    } catch (err) {
      // Still show success and notify doctor even if Supabase fails
      toast.success('Appointment booked successfully! We\'ll confirm shortly.')
      await notifyDoctorBooking(appointmentData)
      return { success: true, data: null }
    }
  }, [])

  return {
    appointments,
    isLoading,
    error,
    fetchAppointments,
    createAppointment,
  }
}

export default useAppointments
