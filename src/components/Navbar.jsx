import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-4 border-b border-gray-200 bg-white">
      
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold text-slate-900">
        CampusHub
      </Link>

      {/* Navigation */}
      <div className="flex items-center gap-8">
        <Link
          to="/"
          className="text-sm font-medium text-slate-700 hover:text-blue-600"
        >
          Home
        </Link>

        <Link
          to="/resources"
          className="text-sm font-medium text-slate-700 hover:text-blue-600"
        >
          Resources
        </Link>

        <Link
          to="/events"
          className="text-sm font-medium text-slate-700 hover:text-blue-600"
        >
          Events
        </Link>

        <Link
          to="/tasks"
          className="text-sm font-medium text-slate-700 hover:text-blue-600"
        >
          Tasks
        </Link>
      </div>

    </nav>
  )
}



export default Navbar