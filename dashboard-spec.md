#
Phase 3: Appointments Dashboard — Feature Specification
# 1. Overview

The Appointments Dashboard displays all booked AI agent appointments in a structured, searchable table. Users can quickly filter appointments by agent name and cancel any appointment directly from the dashboard.

This feature builds on Phase 2: Booking Form by rendering submitted data into a professional management interface.

# 2. Goal

Display a list of all booked agents
Allow filtering by Agent Name
Provide a Cancel action for each appointment
Maintain a clean, professional UI using Tailwind styling

# 3. UI Requirements
# 3.1 Layout Structure

-------------------------------------------------
Appointments Dashboard
-------------------------------------------------
[ Search by Agent Name..................... ]

-------------------------------------------------
| Agent Name | Model | Ailment | Priority | Action |
-------------------------------------------------
| GPT Doctor | GPT-4 | Hallucination | High | Cancel |
| ClaudeBot  | Claude 3.5 | Context Rot | Medium | Cancel |
-------------------------------------------------

# 3.2 Components

Search Bar
Positioned above table
Placeholder: "Search by agent name..."
Tailwind professional styling (blue/slate theme)
Filters table in real-time
Appointments Table

Columns:

Column	Description
Agent Name	Name of AI agent
Model	Model type (GPT-4, Claude etc.)
Ailment	Reported issue
Priority	High / Medium / Low
Action	Cancel button

# 4. Functional Logic
# 4.1 Display Logic
Load appointments from state
Render rows dynamically
If no appointments exist → show empty state

Example empty state:

No appointments found

# 4.2 Search Logic

Search should:

Filter by Agent Name
Case insensitive
Real-time filtering
Does not modify original data

Pseudo Logic:

filteredAppointments = appointments.filter(a =>
  a.agentName.toLowerCase().includes(search.toLowerCase())
)
# 4.3 Cancel Button Logic

Each row includes:

[ Cancel ]

When clicked:

Remove appointment from state
Update UI instantly
No page reload
Optional success toast

Pseudo Logic:

handleCancel(id):
    remove appointment where appointment.id === id
    update state
# 5. State Structure

appointments: Appointment[]
searchTerm: string

Type Definition:

Appointment {
  id: string
  agentName: string
  model: string
  ailment: string
  priority: string
}

# 6. Mock Data (Required)

Use this dummy JSON for development:

[
  {
    "id": "1",
    "agentName": "GPT Doctor",
    "model": "GPT-4",
    "ailment": "Hallucination",
    "priority": "High"
  },
  {
    "id": "2",
    "agentName": "ClaudeBot",
    "model": "Claude 3.5",
    "ailment": "Context Rot",
    "priority": "Medium"
  },
  {
    "id": "3",
    "agentName": "DebugGPT",
    "model": "GPT-4 Turbo",
    "ailment": "Memory Leak",
    "priority": "High"
  },
  {
    "id": "4",
    "agentName": "HelperAI",
    "model": "Gemini Pro",
    "ailment": "Slow Response",
    "priority": "Low"
  },
  {
    "id": "5",
    "agentName": "VisionAgent",
    "model": "Claude 3 Opus",
    "ailment": "Image Misread",
    "priority": "Medium"
  }
]
# 7. Styling Requirements (Tailwind)

Container
centered layout
max-w-5xl
padding
white card
shadow-md
rounded-xl
Table
striped rows
hover highlight
border-slate-200
header bg-slate-100
Search Bar
full width
rounded-lg
border-slate-300
focus:ring-blue-500
Cancel Button
bg-red-500
hover:bg-red-600
text-white
px-3 py-1
rounded-md
text-sm

# 8. Empty State UI

If list is empty:

---------------------------------
No appointments scheduled
---------------------------------

Centered text:

text-slate-500
py-8
# 9. Success Criteria Checklist

UI
 Search bar visible
 Table renders correctly
 Columns match specification
 Cancel button in each row
Functionality
 Mock data loads on page
 Search filters correctly
 Search is case insensitive
 Cancel removes row
 UI updates instantly
Styling
 Tailwind professional theme
 Table hover effect works
 Buttons styled correctly
 Responsive layout
10. Future Enhancements (Optional)
Priority color badges
Sorting by priority
Confirmation modal before cancel
Pagination
Connect to booking form state
LocalStorage persistence

# 11. Phase Completion Definition

Phase 3 is complete when:

Dashboard displays all appointments
Search filters correctly
Cancel removes entries
UI matches professional layout
Mock data renders successfully