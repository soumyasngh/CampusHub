import { useState, useMemo } from "react"
import { useCampus } from "../context/CampusContext"
import AddResourceModal from "./AddResourceModal"
import ViewResourceModal from "./ViewResourceModal"
import {
  SearchIcon,
  PlusIcon,
  DownloadIcon,
  MoreVerticalIcon,
  CloseIcon,
  PdfFileIcon,
  PyqFileIcon,
  CheatSheetIcon,
  SlidesIcon,
  BooksResourceIcon,
  FolderIcon,
  CodeIcon,
  CpuIcon,
  MathIcon,
  AtomIcon,
  ChemistryIcon,
  GearIcon,
  BuildingIcon,
  GridIcon,
  LayersIcon,
  FileTextIcon,
  HelpCircleIcon,
  SparklesIcon,
  PresentationIcon,
  BookIcon,
  ChevronDownIcon
} from "../components/Icons"

const SUBJECTS = [
  { id: "All Subjects", label: "All Subjects", icon: FolderIcon },
  { id: "Computer Science", label: "Computer Science", icon: CodeIcon },
  { id: "Electronics", label: "Electronics", icon: CpuIcon },
  { id: "Mathematics", label: "Mathematics", icon: MathIcon },
  { id: "Physics", label: "Physics", icon: AtomIcon },
  { id: "Chemistry", label: "Chemistry", icon: ChemistryIcon },
  { id: "Mechanical", label: "Mechanical", icon: GearIcon },
  { id: "Civil", label: "Civil", icon: BuildingIcon },
  { id: "Others", label: "Others", icon: GridIcon }
]

const RESOURCE_TYPES = [
  { id: "All Types", label: "All Types", icon: LayersIcon },
  { id: "Notes", label: "Notes", icon: FileTextIcon },
  { id: "PYQs", label: "PYQs", icon: HelpCircleIcon },
  { id: "Cheat Sheets", label: "Cheat Sheets", icon: SparklesIcon },
  { id: "Slides", label: "Slides", icon: PresentationIcon },
  { id: "Books", label: "Books", icon: BookIcon },
  { id: "Others", label: "Others", icon: MoreVerticalIcon }
]

const Resources = () => {
  const { resources, globalSearch, setGlobalSearch, incrementDownloads, showToast } = useCampus()

  const [selectedSubject, setSelectedSubject] = useState("All Subjects")
  const [selectedType, setSelectedType] = useState("All Types")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("Latest")

  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [activePreviewResource, setActivePreviewResource] = useState(null)
  const [activeMenuId, setActiveMenuId] = useState(null)

  const effectiveSearch = searchQuery || globalSearch

  const filteredResources = useMemo(() => {
    return resources
      .filter((res) => {
        if (selectedSubject !== "All Subjects" && res.subject !== selectedSubject) {
          return false
        }
        if (selectedType !== "All Types" && res.type !== selectedType) {
          return false
        }
        if (effectiveSearch.trim()) {
          const q = effectiveSearch.toLowerCase()
          const matchTitle = res.title.toLowerCase().includes(q)
          const matchDesc = res.description.toLowerCase().includes(q)
          const matchSubject = res.subject.toLowerCase().includes(q)
          const matchType = res.type.toLowerCase().includes(q)
          const matchTopics = res.topics?.some((t) => t.toLowerCase().includes(q))
          if (!matchTitle && !matchDesc && !matchSubject && !matchType && !matchTopics) {
            return false
          }
        }
        return true
      })
      .sort((a, b) => {
        if (sortBy === "Most Downloaded") {
          return b.downloads - a.downloads
        }
        if (sortBy === "Alphabetical") {
          return a.title.localeCompare(b.title)
        }
        return 0
      })
  }, [resources, selectedSubject, selectedType, effectiveSearch, sortBy])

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

  const handleCopyLink = (res) => {
    navigator.clipboard?.writeText(window.location.origin + `/resources?id=${res.id}`)
    showToast(`Copied link to "${res.title}"`)
    setActiveMenuId(null)
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#fafcff]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <aside className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="text-xs font-semibold text-slate-800 uppercase tracking-wider mb-2.5 px-3">
                Subjects
              </h3>
              <nav className="space-y-1">
                {SUBJECTS.map((sub) => {
                  const Icon = sub.icon
                  const isSelected = selectedSubject === sub.id
                  return (
                    <button
                      key={sub.id}
                      onClick={() => setSelectedSubject(sub.id)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg text-left transition ${
                        isSelected
                          ? "bg-blue-50 text-blue-600 font-semibold"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${isSelected ? "text-blue-600" : "text-slate-400"}`} />
                      <span className="truncate">{sub.label}</span>
                    </button>
                  )
                })}
              </nav>
            </div>

            <div className="pt-2">
              <h3 className="text-xs font-semibold text-slate-800 uppercase tracking-wider mb-2.5 px-3">
                Resource Type
              </h3>
              <nav className="space-y-1">
                {RESOURCE_TYPES.map((type) => {
                  const Icon = type.icon
                  const isSelected = selectedType === type.id
                  return (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(type.id)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg text-left transition ${
                        isSelected
                          ? "bg-blue-50 text-blue-600 font-semibold"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${isSelected ? "text-blue-600" : "text-slate-400"}`} />
                      <span className="truncate">{type.label}</span>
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
                  Resources
                </h1>
                <p className="text-sm text-slate-500 mt-0.5">
                  Find and share study material, notes, and more.
                </p>
              </div>

              <div>
                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-medium rounded-lg shadow-xs hover:shadow transition"
                >
                  <PlusIcon className="w-4 h-4" />
                  <span>Add Resource</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <SearchIcon className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  placeholder="Search for notes, questions, topics..."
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

              <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
                <div className="relative">
                  <select
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    aria-label="Filter by subject"
                    className="appearance-none pl-3 pr-7 py-2 text-xs sm:text-sm bg-white border border-slate-200 rounded-lg text-slate-700 font-medium focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                  >
                    {SUBJECTS.map((sub) => (
                      <option key={sub.id} value={sub.id}>
                        {sub.label}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
                    <ChevronDownIcon className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="relative">
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    aria-label="Filter by resource type"
                    className="appearance-none pl-3 pr-7 py-2 text-xs sm:text-sm bg-white border border-slate-200 rounded-lg text-slate-700 font-medium focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                  >
                    {RESOURCE_TYPES.map((tp) => (
                      <option key={tp.id} value={tp.id}>
                        {tp.label}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
                    <ChevronDownIcon className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort resources"
                    className="appearance-none pl-3 pr-7 py-2 text-xs sm:text-sm bg-white border border-slate-200 rounded-lg text-slate-700 font-medium focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                  >
                    <option value="Latest">Latest</option>
                    <option value="Most Downloaded">Most Downloaded</option>
                    <option value="Alphabetical">Alphabetical</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
                    <ChevronDownIcon className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </div>

            {(selectedSubject !== "All Subjects" || selectedType !== "All Types" || effectiveSearch) && (
              <div className="flex items-center gap-2 flex-wrap text-xs text-slate-600 bg-white p-2.5 rounded-lg border border-slate-200">
                <span className="font-semibold text-slate-500">Active filters:</span>
                {selectedSubject !== "All Subjects" && (
                  <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md font-medium">
                    {selectedSubject}
                    <button onClick={() => setSelectedSubject("All Subjects")}>×</button>
                  </span>
                )}
                {selectedType !== "All Types" && (
                  <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md font-medium">
                    {selectedType}
                    <button onClick={() => setSelectedType("All Types")}>×</button>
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
                    setSelectedSubject("All Subjects")
                    setSelectedType("All Types")
                    setSearchQuery("")
                    setGlobalSearch("")
                  }}
                  className="text-blue-600 hover:underline ml-auto font-medium"
                >
                  Clear all
                </button>
              </div>
            )}

            {filteredResources.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-200 p-12 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                  <SearchIcon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-semibold text-slate-800">
                  {resources.length === 0 ? "No resources available yet." : "No resources match your search."}
                </h3>
                <p className="text-sm text-slate-500 max-w-sm mx-auto">
                  {resources.length === 0
                    ? "Study materials and notes will appear here once added."
                    : "Try adjusting your search terms or filters to find study materials."}
                </p>
                <div className="pt-2">
                  {resources.length === 0 ? (
                    <button
                      onClick={() => setIsAddModalOpen(true)}
                      className="px-4 py-2 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition"
                    >
                      + Add First Resource
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setSelectedSubject("All Subjects")
                        setSelectedType("All Types")
                        setSearchQuery("")
                        setGlobalSearch("")
                      }}
                      className="px-4 py-2 text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition"
                    >
                      Reset All Filters
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-3 sm:space-y-3.5">
                {filteredResources.map((res) => (
                  <div
                    key={res.id}
                    className="relative bg-white rounded-xl border border-slate-200/90 p-4 sm:p-4.5 hover:shadow-xs hover:border-slate-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-3.5 sm:gap-4 flex-1 min-w-0">
                      {renderBadgeIcon(res.type)}

                      <div className="space-y-1 min-w-0 flex-1">
                        <h3 className="text-sm sm:text-base font-semibold text-slate-900 leading-snug hover:text-blue-600 transition cursor-pointer"
                            onClick={() => setActivePreviewResource(res)}
                        >
                          {res.title}
                        </h3>

                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <span className="font-medium text-slate-700">{res.subject}</span>
                          <span>•</span>
                          <span>{res.type === "PYQs" ? "Previous Year Questions" : res.type}</span>
                        </div>

                        <p className="text-xs text-slate-600 line-clamp-1">
                          {res.description}
                        </p>

                        <div className="flex items-center gap-2 pt-1 text-xs text-slate-400">
                          <span className="w-4.5 h-4.5 rounded-full bg-slate-800 text-white text-[9px] flex items-center justify-center font-bold">
                            {res.uploaderInitial || res.uploader[0]}
                          </span>
                          <span className="text-slate-600 font-medium">{res.uploader}</span>
                          <span>•</span>
                          <span>{res.time}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-3 sm:gap-4 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                      <button
                        onClick={() => incrementDownloads(res.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-blue-600 p-1 rounded-md hover:bg-slate-50 transition"
                        title="Download resource"
                      >
                        <DownloadIcon className="w-3.5 h-3.5 text-slate-500" />
                        <span>{res.downloads}</span>
                      </button>

                      <button
                        onClick={() => setActivePreviewResource(res)}
                        className="px-3.5 py-1.5 text-xs sm:text-sm font-medium border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 rounded-lg transition"
                      >
                        View
                      </button>

                      <div className="relative">
                        <button
                          onClick={() => setActiveMenuId(activeMenuId === res.id ? null : res.id)}
                          className="p-1.5 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-100 transition"
                          aria-label="More actions"
                        >
                          <MoreVerticalIcon className="w-4 h-4" />
                        </button>

                        {activeMenuId === res.id && (
                          <div className="absolute right-0 mt-1 w-36 bg-white rounded-lg shadow-lg border border-slate-100 py-1 z-30 animate-fade-in text-xs">
                            <button
                              onClick={() => {
                                setActivePreviewResource(res)
                                setActiveMenuId(null)
                              }}
                              className="w-full text-left px-3 py-1.5 hover:bg-slate-50 text-slate-700"
                            >
                              Quick Preview
                            </button>
                            <button
                              onClick={() => {
                                incrementDownloads(res.id)
                                setActiveMenuId(null)
                              }}
                              className="w-full text-left px-3 py-1.5 hover:bg-slate-50 text-slate-700"
                            >
                              Download File
                            </button>
                            <button
                              onClick={() => handleCopyLink(res)}
                              className="w-full text-left px-3 py-1.5 hover:bg-slate-50 text-slate-700"
                            >
                              Copy Share Link
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </main>
        </div>
      </div>

      <AddResourceModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />

      <ViewResourceModal
        resource={activePreviewResource}
        isOpen={!!activePreviewResource}
        onClose={() => setActivePreviewResource(null)}
      />
    </div>
  )
}

export default Resources
