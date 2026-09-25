import { useState, useRef, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { SearchIcon, BellIcon, CloseIcon } from "./Icons"
import { useCampus } from "../context/CampusContext"

const Navbar = () => {
  const location = useLocation()
  const { globalSearch, setGlobalSearch, user, isAuthenticated, logout } = useCampus()
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const notifRef = useRef(null)
  const profileRef = useRef(null)

  const getSearchPlaceholder = () => {
    switch (location.pathname) {
      case "/resources":
        return "Search resources..."
      case "/events":
        return "Search events..."
      case "/tasks":
        return "Search tasks..."
      default:
        return "Search anything..."
    }
  }

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotifications(false)
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfile(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Resources", path: "/resources" },
    { name: "Events", path: "/events" },
    { name: "Tasks", path: "/tasks" }
  ]

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-10">
            <Link to="/" className="text-xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
              CampusHub
            </Link>

            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => {
                const isActive =
                  link.path === "/"
                    ? location.pathname === "/"
                    : location.pathname.startsWith(link.path)

                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`relative py-5 text-sm font-medium transition-colors ${
                      isActive
                        ? "text-blue-600 font-semibold"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-blue-600 rounded-full" />
                    )}
                  </Link>
                )
              })}
            </nav>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <div className="relative w-40 sm:w-56 md:w-64">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <SearchIcon className="w-3.5 h-3.5" />
              </div>
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder={getSearchPlaceholder()}
                className="w-full pl-8.5 pr-3 py-1.5 text-xs bg-slate-50 hover:bg-slate-100/70 focus:bg-white text-slate-800 placeholder-slate-400 border border-slate-200 rounded-full focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition"
              />
              {globalSearch && (
                <button
                  onClick={() => setGlobalSearch("")}
                  className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-slate-600"
                >
                  <CloseIcon className="w-3 h-3" />
                </button>
              )}
            </div>

            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-slate-600 hover:text-slate-900 rounded-full hover:bg-slate-100 transition"
                aria-label="Notifications"
              >
                <BellIcon className="w-5 h-5 text-slate-600" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-600 rounded-full ring-2 ring-white" />
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50 animate-fade-in">
                  <div className="flex items-center justify-between px-4 py-2 border-b border-slate-100">
                    <span className="font-semibold text-xs text-slate-900 uppercase tracking-wider">Campus Updates</span>
                    <span className="text-[11px] text-blue-600 hover:underline cursor-pointer">Mark all read</span>
                  </div>
                  <div className="p-4 text-center text-xs text-slate-400">
                    No notifications yet.
                  </div>
                  <div className="px-4 pt-2 pb-1 border-t border-slate-100 text-center">
                    <Link
                      to="/events"
                      onClick={() => setShowNotifications(false)}
                      className="text-xs text-blue-600 hover:underline font-medium"
                    >
                      View all campus announcements →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <div className="relative" ref={profileRef}>
              {isAuthenticated ? (
                <button
                  type="button"
                  onClick={() => setShowProfile(!showProfile)}
                  className="w-8 h-8 rounded-full bg-slate-900 text-white font-semibold text-xs flex items-center justify-center hover:opacity-90 transition shadow-xs ring-2 ring-slate-100 cursor-pointer"
                  aria-label="Student profile"
                >
                  {user?.email ? user.email[0].toUpperCase() : "T"}
                </button>
              ) : (
                <Link
                  to="/login"
                  className="px-3 py-1.5 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition"
                >
                  Log In
                </Link>
              )}

              {showProfile && isAuthenticated && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-100 p-4 z-50 animate-fade-in">
                  <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                    <div className="w-10 h-10 rounded-full bg-slate-900 text-white font-semibold flex items-center justify-center">
                      {user?.email ? user.email[0].toUpperCase() : "T"}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-semibold text-slate-900 truncate">
                        Student Account
                      </h4>
                      <p className="text-xs text-slate-500 truncate">
                        {user?.email || "test@campushub.com"}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 space-y-1 text-xs">
                    <Link
                      to="/tasks"
                      onClick={() => setShowProfile(false)}
                      className="block px-2.5 py-1.5 rounded-md text-slate-700 hover:bg-slate-50 font-medium"
                    >
                      My Tasks & Deadlines
                    </Link>
                    <Link
                      to="/resources"
                      onClick={() => setShowProfile(false)}
                      className="block px-2.5 py-1.5 rounded-md text-slate-700 hover:bg-slate-50 font-medium"
                    >
                      Saved Resources
                    </Link>
                    <Link
                      to="/events"
                      onClick={() => setShowProfile(false)}
                      className="block px-2.5 py-1.5 rounded-md text-slate-700 hover:bg-slate-50 font-medium"
                    >
                      Registered Events
                    </Link>
                  </div>
                  <div className="pt-2 mt-2 border-t border-slate-100">
                    <button
                      onClick={() => {
                        logout()
                        setShowProfile(false)
                      }}
                      className="w-full text-left px-2.5 py-1.5 text-xs text-rose-600 hover:bg-rose-50 rounded-md font-medium transition cursor-pointer"
                    >
                      Log out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="md:hidden flex items-center justify-around border-t border-slate-100 bg-white py-2 px-4">
        {navLinks.map((link) => {
          const isActive =
            link.path === "/"
              ? location.pathname === "/"
              : location.pathname.startsWith(link.path)

          return (
            <Link
              key={link.name}
              to={link.path}
              className={`text-xs font-medium py-1 px-2.5 rounded-md ${
                isActive
                  ? "text-blue-600 bg-blue-50 font-semibold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {link.name}
            </Link>
          )
        })}
      </div>
    </header>
  )
}

export default Navbar
