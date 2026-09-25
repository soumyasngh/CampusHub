import { useState, useMemo } from "react"
import { useCampus } from "../context/CampusContext"
import AddTaskModal from "./AddTaskModal"
import {
  PlusIcon,
  CheckIcon,
  MoreVerticalIcon,
  LightbulbIcon,
  ClipboardListIcon,
  ClockIcon,
  CheckCircleIcon,
  LayersIcon,
  BookIcon,
  UsersIcon,
  SparklesIcon,
  GridIcon
} from "../components/Icons"

const STATUS_FILTERS = [
  { id: "all", label: "All Tasks", icon: ClipboardListIcon },
  { id: "active", label: "Active", icon: ClockIcon },
  { id: "completed", label: "Completed", icon: CheckCircleIcon }
]

const CATEGORY_FILTERS = [
  { id: "All", label: "All", icon: LayersIcon },
  { id: "Academic", label: "Academic", icon: BookIcon },
  { id: "Personal", label: "Personal", icon: UsersIcon },
  { id: "Clubs & Societies", label: "Clubs & Societies", icon: SparklesIcon },
  { id: "Others", label: "Others", icon: GridIcon }
]

const Tasks = () => {
  const { tasks, toggleTask, deleteTask, globalSearch } = useCampus()

  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [activeMenuId, setActiveMenuId] = useState(null)

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      if (statusFilter === "active" && t.completed) return false
      if (statusFilter === "completed" && !t.completed) return false

      if (selectedCategory !== "All" && t.category !== selectedCategory) {
        return false
      }

      if (globalSearch.trim()) {
        const q = globalSearch.toLowerCase()
        if (
          !t.title.toLowerCase().includes(q) &&
          !t.category.toLowerCase().includes(q)
        ) {
          return false
        }
      }

      return true
    })
  }, [tasks, statusFilter, selectedCategory, globalSearch])

  const getCategoryBadgeClass = (category) => {
    switch (category) {
      case "Academic":
        return "bg-blue-50 text-blue-700 border-blue-100"
      case "Personal":
        return "bg-emerald-50 text-emerald-700 border-emerald-100"
      case "Clubs & Societies":
        return "bg-purple-50 text-purple-700 border-purple-100"
      default:
        return "bg-slate-100 text-slate-600 border-slate-200"
    }
  }

  const getDueDateClass = (task) => {
    if (task.completed || !task.dueDate || task.dueDate === "Upcoming") {
      return "text-slate-600"
    }

    const parsed = new Date(task.dueDate)
    if (Number.isNaN(parsed.getTime())) {
      return "text-slate-600"
    }

    const daysUntilDue = Math.ceil((parsed - new Date()) / (1000 * 60 * 60 * 24))
    return daysUntilDue <= 3 ? "text-rose-500" : "text-slate-600"
  }

  const activeCount = tasks.filter((t) => !t.completed).length
  const completedCount = tasks.filter((t) => t.completed).length

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#fafcff]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <aside className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="text-xs font-semibold text-slate-800 uppercase tracking-wider mb-2.5 px-3">
                Filters
              </h3>
              <nav className="space-y-1">
                {STATUS_FILTERS.map((filter) => {
                  const Icon = filter.icon
                  const isSelected = statusFilter === filter.id
                  return (
                    <button
                      key={filter.id}
                      onClick={() => setStatusFilter(filter.id)}
                      className={`w-full flex items-center justify-between px-3 py-2 text-xs sm:text-sm font-medium rounded-lg text-left transition ${
                        isSelected
                          ? "bg-blue-50 text-blue-600 font-semibold"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className={`w-4 h-4 shrink-0 ${isSelected ? "text-blue-600" : "text-slate-400"}`} />
                        <span>{filter.label}</span>
                      </div>
                      <span className="text-[11px] text-slate-400">
                        {filter.id === "all" ? tasks.length : filter.id === "active" ? activeCount : completedCount}
                      </span>
                    </button>
                  )
                })}
              </nav>
            </div>

            <div className="pt-2">
              <h3 className="text-xs font-semibold text-slate-800 uppercase tracking-wider mb-2.5 px-3">
                Categories
              </h3>
              <nav className="space-y-1">
                {CATEGORY_FILTERS.map((cat) => {
                  const Icon = cat.icon
                  const isSelected = selectedCategory === cat.id
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg text-left transition ${
                        isSelected
                          ? "bg-blue-50 text-blue-600 font-semibold"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${isSelected ? "text-blue-600" : "text-slate-400"}`} />
                      <span className="truncate">{cat.label}</span>
                    </button>
                  )
                })}
              </nav>
            </div>
          </aside>

          <main className="lg:col-span-9 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                  My Tasks
                </h1>
                <p className="text-sm text-slate-500 mt-0.5">
                  Stay organized and never miss a deadline.
                </p>
              </div>

              <div>
                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-medium rounded-lg shadow-xs hover:shadow transition"
                >
                  <PlusIcon className="w-4 h-4" />
                  <span>Add Task</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-6 border-b border-slate-200">
              {STATUS_FILTERS.map((tab) => {
                const isActive = statusFilter === tab.id
                return (
                  <button
                    key={tab.id}
                    onClick={() => setStatusFilter(tab.id)}
                    className={`relative pb-3 text-xs sm:text-sm font-medium transition cursor-pointer ${
                      isActive
                        ? "text-blue-600 font-semibold"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    <span>{tab.label.replace(" Tasks", "")}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
                    )}
                  </button>
                )
              })}
            </div>

            {filteredTasks.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-200 p-10 text-center space-y-3">
                <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                  <CheckCircleIcon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-semibold text-slate-800">
                  {tasks.length === 0
                    ? "No tasks yet."
                    : statusFilter === "completed"
                    ? "No completed tasks yet."
                    : "No tasks found matching filter."}
                </h3>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  {tasks.length === 0
                    ? "Add your assignments, project milestones, or deadlines to stay organized."
                    : statusFilter === "completed"
                    ? "Check off tasks as you finish them to see them archived here."
                    : "Try adjusting your category or filter selection."}
                </p>
                <div className="pt-1">
                  <button
                    onClick={() => setIsAddModalOpen(true)}
                    className="px-3.5 py-1.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition"
                  >
                    + Add Task
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                {filteredTasks.map((task) => (
                  <div
                    key={task.id}
                    className={`bg-white rounded-xl border border-slate-200/90 p-3.5 sm:p-4 flex items-center justify-between gap-4 transition hover:border-slate-300 ${
                      task.completed ? "bg-slate-50/50" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3.5 flex-1 min-w-0">
                      <button
                        type="button"
                        onClick={() => toggleTask(task.id)}
                        className={`w-5 h-5 rounded-md border flex items-center justify-center transition shrink-0 cursor-pointer ${
                          task.completed
                            ? "bg-blue-600 border-blue-600 text-white"
                            : "border-slate-300 hover:border-blue-500 bg-white"
                        }`}
                        aria-label={task.completed ? "Mark as active" : "Mark as completed"}
                      >
                        {task.completed && <CheckIcon className="w-3.5 h-3.5 text-white" />}
                      </button>

                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 flex-1 min-w-0">
                        <span
                          onClick={() => toggleTask(task.id)}
                          className={`text-xs sm:text-sm cursor-pointer select-none transition truncate ${
                            task.completed
                              ? "line-through text-slate-400 font-normal"
                              : "text-slate-800 font-medium hover:text-blue-600"
                          }`}
                        >
                          {task.title}
                        </span>

                        <span
                          className={`inline-block px-2 py-0.5 text-[11px] font-medium rounded-md border w-fit ${getCategoryBadgeClass(
                            task.category
                          )}`}
                        >
                          {task.category}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span
                        className={`text-xs font-medium ${
                          task.completed ? "text-slate-400" : getDueDateClass(task)
                        }`}
                      >
                        {task.dueDate}
                      </span>

                      <div className="relative">
                        <button
                          onClick={() => setActiveMenuId(activeMenuId === task.id ? null : task.id)}
                          className="p-1.5 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-100 transition"
                          aria-label="Task options"
                        >
                          <MoreVerticalIcon className="w-4 h-4" />
                        </button>

                        {activeMenuId === task.id && (
                          <div className="absolute right-0 mt-1 w-32 bg-white rounded-lg shadow-lg border border-slate-100 py-1 z-30 animate-fade-in text-xs">
                            <button
                              onClick={() => {
                                toggleTask(task.id)
                                setActiveMenuId(null)
                              }}
                              className="w-full text-left px-3 py-1.5 hover:bg-slate-50 text-slate-700"
                            >
                              {task.completed ? "Mark Active" : "Mark Done"}
                            </button>
                            <button
                              onClick={() => {
                                deleteTask(task.id)
                                setActiveMenuId(null)
                              }}
                              className="w-full text-left px-3 py-1.5 hover:bg-red-50 text-red-600"
                            >
                              Delete Task
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="rounded-xl border border-blue-100 bg-[#f1f6fd] p-4 flex items-center gap-3 text-slate-700">
              <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                <LightbulbIcon className="w-4 h-4 text-blue-600" />
              </div>
              <p className="text-xs sm:text-sm font-medium italic text-slate-700">
                Small steps every day lead to big results.
              </p>
            </div>

          </main>
        </div>
      </div>

      <AddTaskModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
    </div>
  )
}

export default Tasks
