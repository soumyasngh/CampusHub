import { Link } from "react-router-dom"
import { BookIcon, CalendarIcon, CheckSquareIcon, ArrowRightIcon } from "./components/Icons"
import { useCampus } from "./context/CampusContext"

const Home = () => {
  const { isAuthenticated } = useCampus()

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#fafcff]">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12 sm:space-y-16">
        <section className="w-full">
          <div className="w-full space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-tight text-slate-900 leading-[1.15]">
              Everything you need <br className="hidden sm:inline" />
              for a better <span className="text-blue-600">campus life.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Find study resources, explore events, and stay on top of your tasks — all in one place.
            </p>

            <div className="pt-2">
              <Link
                to={isAuthenticated ? "/resources" : "/login"}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm sm:text-base shadow-xs hover:shadow transition-all group cursor-pointer"
              >
                <span>Get Started</span>
                <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl border border-slate-200/80 p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5">
                <BookIcon className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-lg font-semibold text-slate-900 mb-2">Resources</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Access and share notes, PYQs, cheat sheets and more.
              </p>
            </div>
            <div className="mt-6 pt-2">
              <Link
                to="/resources"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 group"
              >
                <span>Browse Resources</span>
                <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200/80 p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center mb-5">
                <CalendarIcon className="w-6 h-6 text-rose-500" />
              </div>
              <h2 className="text-lg font-semibold text-slate-900 mb-2">Events</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Discover hackathons, workshops, talks and campus events.
              </p>
            </div>
            <div className="mt-6 pt-2">
              <Link
                to="/events"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 group"
              >
                <span>Explore Events</span>
                <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200/80 p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5">
                <CheckSquareIcon className="w-6 h-6 text-emerald-600" />
              </div>
              <h2 className="text-lg font-semibold text-slate-900 mb-2">Tasks</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Plan your work, set deadlines and stay productive.
              </p>
            </div>
            <div className="mt-6 pt-2">
              <Link
                to="/tasks"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 group"
              >
                <span>Open Tasks</span>
                <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-blue-100 bg-[#f1f6fd] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 overflow-hidden">
          <div className="max-w-md">
            <p className="text-lg sm:text-xl font-medium text-slate-800 tracking-tight">
              &ldquo; A more connected campus, a brighter you. &rdquo;
            </p>
          </div>

          <div className="shrink-0 text-slate-600 select-none">
            <svg
              className="w-44 sm:w-52 h-20 sm:h-24"
              viewBox="0 0 240 100"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="10" y1="92" x2="230" y2="92" strokeWidth="1" strokeDasharray="3 3" className="text-slate-300" />
              <circle cx="50" cy="30" r="10" />
              <path d="M42 32 Q 36 38 40 45" />
              <path d="M50 40 L50 68" />
              <path d="M50 48 Q 38 52 36 62" />
              <rect x="30" y="56" width="10" height="12" rx="1.5" strokeWidth="1.4" />
              <path d="M50 48 Q 58 54 62 62" />
              <path d="M44 46 Q 36 50 38 60 Q 42 66 46 62" />
              <path d="M50 68 L44 92" />
              <path d="M50 68 L56 92" />
              <circle cx="105" cy="24" r="10.5" />
              <path d="M96 22 Q 105 15 114 22" />
              <path d="M105 35 L105 66" />
              <path d="M105 44 Q 94 48 92 58" />
              <path d="M105 44 Q 116 48 122 56" />
              <path d="M110 42 Q 120 48 118 62" />
              <path d="M105 66 L98 92" />
              <path d="M105 66 L112 92" />
              <circle cx="160" cy="28" r="10" />
              <path d="M152 24 Q 160 18 168 24" />
              <path d="M160 38 L160 67" />
              <path d="M160 46 Q 150 50 148 58" />
              <path d="M160 46 Q 170 52 174 60" />
              <path d="M164 44 Q 175 48 172 62" />
              <path d="M160 67 L154 92" />
              <path d="M160 67 L168 92" />
            </svg>
          </div>
        </section>

      </main>
    </div>
  )
}

export default Home
