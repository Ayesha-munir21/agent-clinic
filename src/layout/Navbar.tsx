import { NavLink } from 'react-router-dom'

const baseLinkClasses =
  'rounded-md px-4 py-2 text-sm font-medium transition-colors duration-200'

export function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <h1 className="text-lg font-semibold tracking-tight text-slate-900">Agent Clinic</h1>
        <nav className="flex items-center gap-2">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${baseLinkClasses} ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/booking"
            className={({ isActive }) =>
              `${baseLinkClasses} ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`
            }
          >
            Book Appointment
          </NavLink>
          <NavLink
            to="/appointments"
            className={({ isActive }) =>
              `${baseLinkClasses} ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`
            }
          >
            Appointments
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
