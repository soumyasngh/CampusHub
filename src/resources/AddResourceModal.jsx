import { useState } from "react"
import Modal from "../components/Modal"
import { useCampus } from "../context/CampusContext"

const AddResourceModal = ({ isOpen, onClose }) => {
  const { addResource } = useCampus()

  const [formData, setFormData] = useState({
    title: "",
    subject: "Computer Science",
    type: "Notes",
    description: "",
    uploader: "Student",
    topics: "",
    fileSize: "3.5 MB"
  })

  const [errors, setErrors] = useState({})

  const subjects = [
    "Computer Science",
    "Electronics",
    "Mathematics",
    "Physics",
    "Chemistry",
    "Mechanical",
    "Civil",
    "Others"
  ]

  const types = ["Notes", "PYQs", "Cheat Sheets", "Slides", "Books", "Others"]

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = {}
    if (!formData.title.trim()) newErrors.title = "Title is required"
    if (!formData.description.trim()) newErrors.description = "Description is required"

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    const topicsArray = formData.topics
      ? formData.topics.split(",").map((t) => t.trim()).filter(Boolean)
      : ["General Study Material"]

    addResource({
      title: formData.title.trim(),
      subject: formData.subject,
      type: formData.type,
      description: formData.description.trim(),
      uploader: formData.uploader.trim() || "Student",
      topics: topicsArray,
      fileSize: formData.fileSize || "2.4 MB"
    })

    setFormData({
      title: "",
      subject: "Computer Science",
      type: "Notes",
      description: "",
      uploader: "Student",
      topics: "",
      fileSize: "3.5 MB"
    })
    setErrors({})
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add New Resource"
      subtitle="Share notes, PYQs, cheat sheets or slides with fellow students."
      maxWidth="max-w-lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
            Resource Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. Theory of Computation Complete Notes"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className={`w-full px-3 py-2 text-sm bg-white border rounded-lg focus:outline-none focus:ring-1 transition ${
              errors.title
                ? "border-red-400 focus:ring-red-500"
                : "border-slate-200 focus:ring-blue-500 focus:border-blue-500"
            }`}
          />
          {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Subject
            </label>
            <select
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            >
              {subjects.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Resource Type
            </label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            >
              {types.map((tp) => (
                <option key={tp} value={tp}>
                  {tp}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            rows="3"
            placeholder="Briefly describe what units, chapters, or syllabus this covers..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className={`w-full px-3 py-2 text-sm bg-white border rounded-lg focus:outline-none focus:ring-1 transition ${
              errors.description
                ? "border-red-400 focus:ring-red-500"
                : "border-slate-200 focus:ring-blue-500 focus:border-blue-500"
            }`}
          />
          {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
            Topics / Tags (comma-separated)
          </label>
          <input
            type="text"
            placeholder="e.g. Unit 1, DFA, NFA, Pumping Lemma"
            value={formData.topics}
            onChange={(e) => setFormData({ ...formData, topics: e.target.value })}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
            Uploaded By
          </label>
          <input
            type="text"
            value={formData.uploader}
            onChange={(e) => setFormData({ ...formData, uploader: e.target.value })}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-xs transition"
          >
            Add Resource
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default AddResourceModal
