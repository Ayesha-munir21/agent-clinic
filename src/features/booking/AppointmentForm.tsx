import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'

type FormData = {
  agentName: string
  modelType: string
  ailment: string
  priority: string
}

type FormErrors = Partial<Record<keyof FormData, string>>

type Appointment = FormData & {
  id: string
  createdAt: string
}

const initialFormData: FormData = {
  agentName: '',
  modelType: '',
  ailment: '',
  priority: '',
}

const modelOptions = ['GPT-4', 'GPT-4.1', 'Claude 3.5', 'Gemini 1.5', 'Other']
const ailmentOptions = ['Hallucination', 'Context Rot', 'Overfitting', 'Memory Leak', 'Tool Confusion']
const priorityOptions = ['Low', 'Medium', 'High', 'Critical']

function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {}

  if (!data.agentName.trim()) {
    errors.agentName = 'Agent name is required'
  } else if (data.agentName.trim().length < 2) {
    errors.agentName = 'Agent name must be at least 2 characters'
  }

  if (!data.modelType) {
    errors.modelType = 'Please select a model type'
  }

  if (!data.ailment) {
    errors.ailment = 'Please select an ailment'
  }

  if (!data.priority) {
    errors.priority = 'Please select a priority level'
  }

  return errors
}

export function AppointmentForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [errors, setErrors] = useState<FormErrors>({})
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [isSuccessVisible, setIsSuccessVisible] = useState(false)

  const totalAppointments = useMemo(() => appointments.length, [appointments.length])

  useEffect(() => {
    if (!isSuccessVisible) {
      return
    }

    const timerId = window.setTimeout(() => {
      setIsSuccessVisible(false)
    }, 3000)

    return () => {
      window.clearTimeout(timerId)
    }
  }, [isSuccessVisible])

  const setField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const validateSingleField = (field: keyof FormData, value: string) => {
    const nextData = { ...formData, [field]: value }
    const validationErrors = validateForm(nextData)

    setErrors((prev) => ({
      ...prev,
      [field]: validationErrors[field],
    }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validationErrors = validateForm(formData)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    setAppointments((prev) => [
      ...prev,
      {
        ...formData,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      },
    ])
    setFormData(initialFormData)
    setIsSuccessVisible(true)
  }

  const inputClasses = (field: keyof FormData) =>
    `w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
      errors[field] ? 'border-red-500' : 'border-slate-300'
    }`

  return (
    <>
      {isSuccessVisible && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 top-4 z-50 rounded-lg bg-blue-600 px-4 py-3 text-sm text-white shadow-lg"
        >
          Agent appointment booked successfully
        </div>
      )}

      <section className="mx-auto mt-10 max-w-md rounded-xl bg-white p-6 shadow-lg">
        <h2 className="mb-4 text-2xl font-semibold text-slate-800">Book Agent Appointment</h2>
        <form className="space-y-4" onSubmit={handleSubmit} noValidate>
          <div>
            <label htmlFor="agentName" className="mb-1 block text-sm font-medium text-slate-700">
              Agent Name
            </label>
            <input
              id="agentName"
              name="agentName"
              type="text"
              placeholder="Enter agent name"
              value={formData.agentName}
              onChange={(event) => setField('agentName', event.target.value)}
              onBlur={(event) => validateSingleField('agentName', event.target.value)}
              className={inputClasses('agentName')}
              aria-invalid={Boolean(errors.agentName)}
              aria-describedby={errors.agentName ? 'agentName-error' : undefined}
            />
            {errors.agentName && (
              <p id="agentName-error" className="mt-1 text-sm text-red-500" role="alert">
                {errors.agentName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="modelType" className="mb-1 block text-sm font-medium text-slate-700">
              Model Type
            </label>
            <select
              id="modelType"
              name="modelType"
              value={formData.modelType}
              onChange={(event) => setField('modelType', event.target.value)}
              onBlur={(event) => validateSingleField('modelType', event.target.value)}
              className={inputClasses('modelType')}
              aria-invalid={Boolean(errors.modelType)}
              aria-describedby={errors.modelType ? 'modelType-error' : undefined}
            >
              <option value="">Select model type</option>
              {modelOptions.map((model) => (
                <option key={model} value={model}>
                  {model}
                </option>
              ))}
            </select>
            {errors.modelType && (
              <p id="modelType-error" className="mt-1 text-sm text-red-500" role="alert">
                {errors.modelType}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="ailment" className="mb-1 block text-sm font-medium text-slate-700">
              Ailment
            </label>
            <select
              id="ailment"
              name="ailment"
              value={formData.ailment}
              onChange={(event) => setField('ailment', event.target.value)}
              onBlur={(event) => validateSingleField('ailment', event.target.value)}
              className={inputClasses('ailment')}
              aria-invalid={Boolean(errors.ailment)}
              aria-describedby={errors.ailment ? 'ailment-error' : undefined}
            >
              <option value="">Select ailment</option>
              {ailmentOptions.map((ailment) => (
                <option key={ailment} value={ailment}>
                  {ailment}
                </option>
              ))}
            </select>
            {errors.ailment && (
              <p id="ailment-error" className="mt-1 text-sm text-red-500" role="alert">
                {errors.ailment}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="priority" className="mb-1 block text-sm font-medium text-slate-700">
              Priority Level
            </label>
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={(event) => setField('priority', event.target.value)}
              onBlur={(event) => validateSingleField('priority', event.target.value)}
              className={inputClasses('priority')}
              aria-invalid={Boolean(errors.priority)}
              aria-describedby={errors.priority ? 'priority-error' : undefined}
            >
              <option value="">Select priority level</option>
              {priorityOptions.map((priority) => (
                <option key={priority} value={priority}>
                  {priority}
                </option>
              ))}
            </select>
            {errors.priority && (
              <p id="priority-error" className="mt-1 text-sm text-red-500" role="alert">
                {errors.priority}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-2 text-white transition hover:bg-blue-700"
          >
            Submit Appointment
          </button>
        </form>

        <p className="mt-4 text-xs text-slate-500">Bookings captured in local state: {totalAppointments}</p>
      </section>
    </>
  )
}
