import { useState } from 'react'
import { useForm as useRHF } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

/**
 * Enhanced form hook wrapping React Hook Form with Zod validation
 * @param {import('zod').ZodSchema} schema - Zod validation schema
 * @param {object} defaultValues - Default form values
 */
export const useForm = (schema, defaultValues = {}) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const form = useRHF({
    resolver: zodResolver(schema),
    defaultValues,
    mode: 'onBlur',
  })

  const handleSubmit = (onSubmit) => {
    return form.handleSubmit(async (data) => {
      try {
        setIsSubmitting(true)
        setSubmitError(null)
        setSubmitSuccess(false)
        await onSubmit(data)
        setSubmitSuccess(true)
        form.reset()
      } catch (err) {
        setSubmitError(err.message || 'Something went wrong. Please try again.')
      } finally {
        setIsSubmitting(false)
      }
    })
  }

  return {
    ...form,
    isSubmitting,
    submitError,
    submitSuccess,
    handleSubmit,
  }
}

export default useForm
