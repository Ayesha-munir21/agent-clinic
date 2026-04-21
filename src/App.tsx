import { Navigate, Route, Routes } from 'react-router-dom'
import { Navbar } from './layout/Navbar'
import { AppointmentsPage } from './pages/AppointmentsPage'
import { BookingPage } from './pages/BookingPage'
import { HomePage } from './pages/HomePage'

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl p-4 sm:p-6">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/appointments" element={<AppointmentsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
