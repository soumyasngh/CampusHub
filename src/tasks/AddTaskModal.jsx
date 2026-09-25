import { useState } from "react"
import Modal from "../components/Modal"
import { useCampus } from "../context/CampusContext"

const AddTaskModal = ({ isOpen, onClose }) => {
  const { addTask } = useCampus()

  const [title, setTitle] = useState("")
  const [category, setCategory] = useState("Academic")
  const [dueDate, setDueDate] = useState("")
  const [error, setError] = useState("")

  const categories = ["Academic", "Personal", "Clubs & Societies", "Others"]

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) {
      setError("Please enter a task title")
      return
    }

    addTask({
      title: title.trim(),
      category,
      dueDate: dueDate || "Upcoming"
    })

    setTitle("")
    setCategory("Academic")
    setDueDate("")
    setError("")
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add New Task"
      subtitle="Organize your study goals, assignments, and campus deadlines."
      maxWidth="max-w-md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
            Task Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. Finish Operating Systems Lab 3"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`w-full px-3 py-2 text-sm bg-white border rounded-lg focus:outline-none focus:ring-1 transition ${
              error ? "border-red-400 focus:ring-red-500" : "border-slate-200 focus:ring-blue-500 focus:border-blue-500"
            }`}
          />
          {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
            Due Date
          </label>
          <input
            type="text"
            placeholder="Optional due date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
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
            Add Task
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default AddTaskModal
