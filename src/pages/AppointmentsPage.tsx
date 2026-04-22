import { useMemo, useState } from 'react'

type Appointment = {
  id: string
  agentName: string
  model: string
  ailment: string
  priority: 'Low' | 'Medium' | 'High' | 'Critical'
}

const initialAppointments: Appointment[] = [
  {
    id: '1',
    agentName: 'GPT Doctor',
    model: 'GPT-4',
    ailment: 'Hallucination',
    priority: 'High',
  },
  {
    id: '2',
    agentName: 'ClaudeBot',
    model: 'Claude 3.5',
    ailment: 'Context Rot',
    priority: 'Medium',
  },
  {
    id: '3',
    agentName: 'DebugGPT',
    model: 'GPT-4 Turbo',
    ailment: 'Memory Leak',
    priority: 'High',
  },
  {
    id: '4',
    agentName: 'HelperAI',
    model: 'Gemini Pro',
    ailment: 'Slow Response',
    priority: 'Low',
  },
  {
    id: '5',
    agentName: 'VisionAgent',
    model: 'Claude 3 Opus',
    ailment: 'Image Misread',
    priority: 'Medium',
  },
]

export function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredAppointments = useMemo(
    () =>
      appointments.filter((appointment) =>
        appointment.agentName.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
    [appointments, searchTerm],
  )

  const handleCancel = (id: string) => {
    setAppointments((prev) => prev.filter((appointment) => appointment.id !== id))
  }

  return (
    <section className="mx-auto w-full max-w-5xl rounded-xl bg-white p-6 shadow-md">
      <h2 className="mb-4 text-2xl font-semibold text-slate-800">Appointments Dashboard</h2>

      <div className="mb-4">
        <label htmlFor="searchAppointments" className="mb-1 block text-sm font-medium text-slate-700">
          Search by Agent Name
        </label>
        <input
          id="searchAppointments"
          type="text"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search by agent name..."
          className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {filteredAppointments.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-200 py-8 text-center text-slate-500">
          No appointments scheduled
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="px-4 py-3 font-semibold">Agent Name</th>
                <th className="px-4 py-3 font-semibold">Model</th>
                <th className="px-4 py-3 font-semibold">Ailment</th>
                <th className="px-4 py-3 font-semibold">Priority</th>
                <th className="px-4 py-3 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.map((appointment, index) => (
                <tr
                  key={appointment.id}
                  className={`${index % 2 === 0 ? 'bg-white' : 'bg-slate-50'} hover:bg-slate-100`}
                >
                  <td className="px-4 py-3 text-slate-800">{appointment.agentName}</td>
                  <td className="px-4 py-3 text-slate-700">{appointment.model}</td>
                  <td className="px-4 py-3 text-slate-700">{appointment.ailment}</td>
                  <td className="px-4 py-3 text-slate-700">{appointment.priority}</td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => handleCancel(appointment.id)}
                      className="rounded-md bg-red-500 px-3 py-1 text-sm text-white transition hover:bg-red-600"
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
