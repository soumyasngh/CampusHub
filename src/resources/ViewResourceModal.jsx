import Modal from "../components/Modal"
import { DownloadIcon, PdfFileIcon, PyqFileIcon, CheatSheetIcon, SlidesIcon, BooksResourceIcon } from "../components/Icons"
import { useCampus } from "../context/CampusContext"

const ViewResourceModal = ({ resource, isOpen, onClose }) => {
  const { incrementDownloads } = useCampus()

  if (!resource) return null

  const renderBadgeIcon = (type) => {
    switch (type) {
      case "Notes":
        return <PdfFileIcon />
      case "PYQs":
        return <PyqFileIcon />
      case "Cheat Sheets":
        return <CheatSheetIcon />
      case "Slides":
        return <SlidesIcon />
      case "Books":
        return <BooksResourceIcon />
      default:
        return <PdfFileIcon />
    }
  }

  const handleDownload = () => {
    incrementDownloads(resource.id)
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={resource.title}
      subtitle={`${resource.subject} • ${resource.type}`}
      maxWidth="max-w-xl"
    >
      <div className="space-y-5">
        <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
          {renderBadgeIcon(resource.type)}
          <div className="flex-1 min-w-0">
            <h4 className="text-base font-semibold text-slate-900 leading-tight">
              {resource.title}
            </h4>
            <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-slate-500">
              <span className="font-medium text-slate-700">{resource.subject}</span>
              <span>•</span>
              <span className="text-blue-600 font-medium">{resource.type}</span>
              <span>•</span>
              <span>{resource.fileSize || "3.5 MB"}</span>
            </div>
          </div>
        </div>

        <div>
          <h5 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
            About this Resource
          </h5>
          <p className="text-sm text-slate-700 leading-relaxed bg-white p-3 rounded-lg border border-slate-100">
            {resource.description}
          </p>
        </div>

        {resource.topics && resource.topics.length > 0 && (
          <div>
            <h5 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Topics & Syllabus Covered
            </h5>
            <div className="flex flex-wrap gap-1.5">
              {resource.topics.map((topic, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 text-xs rounded-md bg-blue-50/80 text-blue-700 border border-blue-100 font-medium"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 pt-2 text-xs border-t border-slate-100">
          <div>
            <span className="text-slate-400 block mb-0.5">Uploaded By</span>
            <div className="flex items-center gap-2 font-medium text-slate-800">
              <span className="w-5 h-5 rounded-full bg-slate-800 text-white text-[10px] flex items-center justify-center font-bold">
                {resource.uploaderInitial || resource.uploader[0]}
              </span>
              <span>{resource.uploader}</span>
            </div>
          </div>

          <div>
            <span className="text-slate-400 block mb-0.5">Time & Activity</span>
            <div className="text-slate-700">
              <span>{resource.time}</span> • <span className="font-semibold text-slate-900">{resource.downloads} downloads</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div className="text-xs text-slate-500 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Verified verified campus content</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-3.5 py-2 text-sm text-slate-600 hover:text-slate-800 rounded-lg hover:bg-slate-100 transition"
            >
              Close
            </button>
            <button
              onClick={handleDownload}
              className="px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-lg inline-flex items-center gap-2 shadow-xs transition"
            >
              <DownloadIcon className="w-4 h-4 text-white" />
              <span>Download ({resource.downloads})</span>
            </button>
          </div>
        </div>
      </div>
    </Modal>
  )
}

export default ViewResourceModal
