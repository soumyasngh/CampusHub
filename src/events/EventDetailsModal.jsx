import Modal from "../components/Modal"
import { MapPinIcon, ClockIcon, UsersIcon, CheckIcon, CalendarIcon } from "../components/Icons"
import { useCampus } from "../context/CampusContext"

const EventDetailsModal = ({ event, isOpen, onClose }) => {
  const { toggleEventRSVP } = useCampus()

  if (!event) return null

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={event.title}
      subtitle={`${event.categories.join(" • ")}`}
      maxWidth="max-w-xl"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
          <div className="flex items-center gap-2 text-xs text-slate-700">
            <CalendarIcon className="w-4 h-4 text-blue-600" />
            <span className="font-semibold text-slate-900">
              {event.dateMonth} {event.dateDay}, 2025
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-700">
            <ClockIcon className="w-4 h-4 text-slate-500" />
            <span>{event.time}</span>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-700">
            <MapPinIcon className="w-4 h-4 text-slate-500" />
            <span className="font-medium text-slate-900">{event.location}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {event.categories.map((cat, i) => (
            <span
              key={i}
              className="text-xs px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 font-medium"
            >
              {cat}
            </span>
          ))}
          <span className="text-xs text-slate-400 ml-auto flex items-center gap-1.5">
            <UsersIcon className="w-3.5 h-3.5" />
            <span className="font-medium text-slate-700">{event.attendeesCount} campus peers going</span>
          </span>
        </div>

        <div>
          <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
            About the Event
          </h4>
          <p className="text-sm text-slate-700 leading-relaxed bg-white p-3.5 rounded-lg border border-slate-100">
            {event.details || event.description}
          </p>
        </div>

        {event.organizer && (
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-xs">
            <span className="text-slate-400 block mb-0.5">Organized by</span>
            <span className="font-semibold text-slate-800">{event.organizer}</span>
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div className="text-xs text-slate-500">
            {event.isAttending ? (
              <span className="text-emerald-600 font-medium flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                You are registered for this event!
              </span>
            ) : (
              <span>Free admission for all students</span>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={onClose}
              className="px-3.5 py-2 text-sm text-slate-600 hover:text-slate-800 rounded-lg hover:bg-slate-100 transition"
            >
              Close
            </button>
            <button
              onClick={() => toggleEventRSVP(event.id)}
              className={`px-4 py-2 text-sm font-medium rounded-lg inline-flex items-center gap-2 shadow-xs transition ${
                event.isAttending
                  ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
            >
              {event.isAttending ? (
                <>
                  <CheckIcon className="w-3.5 h-3.5 text-white" />
                  <span>Registered ✓</span>
                </>
              ) : (
                <span>Register / RSVP</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </Modal>
  )
}

export default EventDetailsModal
