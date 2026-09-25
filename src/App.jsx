import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom"
import Home from "./Home"
import Resources from "./resources/Resources"
import Events from "./events/Events"
import Tasks from "./tasks/Tasks"
import Login from "./Login"
import Navbar from "./components/Navbar"
import { CampusProvider } from "./context/CampusContext"

const AppContent = () => {
  const location = useLocation()
  const isLoginPage = location.pathname === "/login"

  return (
    <div className="min-h-screen bg-[#fafcff] flex flex-col font-sans text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900">
      {!isLoginPage && <Navbar />}
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/events" element={<Events />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
    </div>
  )
}

const App = () => {
  return (
    <CampusProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </CampusProvider>
  )
}

export default App
