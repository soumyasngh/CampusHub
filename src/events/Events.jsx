import { useState, useMemo } from "react"
import { useCampus } from "../context/CampusContext"
import { EventBanner } from "./EventBanner"
import EventDetailsModal from "./EventDetailsModal"
import {
  SearchIcon,
  MapPinIcon,
  ClockIcon,
  ChevronDownIcon,
  CloseIcon
} from "../components/Icons"

const CATEGORIES = [
  "All Categories",
  "Hackathon",
  "Talk",
  "Career",
  "Cultural",
  "Art",
  "Workshop",
  "Tech",
  "Music",
  "Entrepreneurship"
]

const Events = () => {
  const { events, globalSearch, setGlobalSearch } = useCampus()
  const [selectedCategory, setSelectedCategory] = useState("All Categories")
  const [searchQuery, setSearchQuery] = useState("")
  const [activeEvent, setActiveEvent] = useState(null)

  const effectiveSearch = searchQuery || globalSearch

  const filteredEvents = useMemo(() => {
    return events.filter((ev) => {
      if (selectedCategory !== "All Categories") {
        const hasCategory = ev.categories?.some(
          (c) => c.toLowerCase() === selectedCategory.toLowerCase()
        )
        if (!hasCategory) return false
      }

      if (effectiveSearch.trim()) {
        const q = effectiveSearch.toLowerCase()
        const matchTitle = ev.title?.toLowerCase().includes(q)
        const matchDesc = ev.description?.toLowerCase().includes(q)
        const matchLoc = ev.location?.toLowerCase().includes(q)
        const matchCats = ev.categories?.some((c) => c.toLowerCase().includes(q))
        if (!matchTitle && !matchDesc && !matchLoc && !matchCats) {
          return false
        }
      }

      return true
    })
  }, [events, selectedCategory, effectiveSearch])

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#fafcff]">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Upcoming Events
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Stay updated with the latest events, workshops, and opportunities on campus.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-lg">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <SearchIcon className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-white border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
              >
                <CloseIcon className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="relative shrink-0">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter events by category"
              className="appearance-none pl-3 pr-8 py-2 text-xs sm:text-sm bg-white border border-slate-200 rounded-lg text-slate-700 font-medium focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer shadow-2xs"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
              <ChevronDownIcon className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

        {(selectedCategory !== "All Categories" || effectiveSearch) && (
          <div className="flex items-center gap-2 flex-wrap text-xs text-slate-600 bg-white p-2.5 rounded-lg border border-slate-200">
            <span className="font-semibold text-slate-500">Filtered by:</span>
            {selectedCategory !== "All Categories" && (
              <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md font-medium">
                {selectedCategory}
                <button onClick={() => setSelectedCategory("All Categories")}>×</button>
              </span>
            )}
            {effectiveSearch && (
              <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-medium">
                &ldquo;{effectiveSearch}&rdquo;
                <button onClick={() => { setSearchQuery(""); setGlobalSearch(""); }}>×</button>
              </span>
            )}
            <button
              onClick={() => {
                setSelectedCategory("All Categories")
                setSearchQuery("")
                setGlobalSearch("")
              }}
              className="text-blue-600 hover:underline ml-auto font-medium"
            >
              Clear filters
            </button>
          </div>
        )}

        {filteredEvents.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <SearchIcon className="w-6 h-6" />
            </div>
            <h3 className="text-base font-semibold text-slate-800">
              {events.length === 0 ? "No upcoming events." : "No events found matching your search."}
            </h3>
            <p className="text-sm text-slate-500 max-w-sm mx-auto">
              {events.length === 0
                ? "Campus hackathons, workshops, and student talks will appear here once announced."
                : "No campus events found matching your filter criteria. Try clearing the filter."}
            </p>
            {events.length > 0 && (
              <div className="pt-2">
                <button
                  onClick={() => {
                    setSelectedCategory("All Categories")
                    setSearchQuery("")
                    setGlobalSearch("")
                  }}
                  className="px-4 py-2 text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition"
                >
                  Reset Event Filters
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((ev) => (
              <div
                key={ev.id}
                className="bg-white rounded-xl border border-slate-200/90 overflow-hidden hover:shadow-xs hover:border-slate-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <EventBanner
                    bannerType={ev.bannerType}
                    dateMonth={ev.dateMonth}
                    dateDay={ev.dateDay}
                    imageUrl={ev.imageUrl || ev.image}
                  />

                  <div className="p-4 sm:p-5 space-y-3">
                    <h3
                      onClick={() => setActiveEvent(ev)}
                      className="text-base font-bold text-slate-900 leading-snug hover:text-blue-600 transition cursor-pointer"
                    >
                      {ev.title}
                    </h3>

                    <div className="flex flex-wrap gap-1.5">
                      {ev.categories.map((cat, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-medium"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>

                    <div className="space-y-1.5 text-xs text-slate-600 pt-1">
                      <div className="flex items-center gap-2">
                        <MapPinIcon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{ev.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <ClockIcon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{ev.time}</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed pt-1">
                      {ev.description}
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-5 pt-0 flex items-center justify-between border-t border-slate-100 mt-2">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-1.5 overflow-hidden">
                      <span className="inline-block h-6 w-6 rounded-full bg-slate-800 text-white text-[9px] font-bold ring-2 ring-white flex items-center justify-center">
                        A
                      </span>
                      <span className="inline-block h-6 w-6 rounded-full bg-blue-600 text-white text-[9px] font-bold ring-2 ring-white flex items-center justify-center">
                        R
                      </span>
                      <span className="inline-block h-6 w-6 rounded-full bg-emerald-600 text-white text-[9px] font-bold ring-2 ring-white flex items-center justify-center">
                        S
                      </span>
                    </div>
                    <span className="text-xs font-medium text-slate-600">
                      {ev.attendeesCount} going
                    </span>
                  </div>

                  <button
                    onClick={() => setActiveEvent(ev)}
                    className="px-3 py-1.5 text-xs font-medium border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 rounded-lg transition"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </main>

      <EventDetailsModal
        event={activeEvent}
        isOpen={!!activeEvent}
        onClose={() => setActiveEvent(null)}
      />
    </div>
  )
}

export default Events
