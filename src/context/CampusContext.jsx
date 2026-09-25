import { createContext, useContext, useState, useEffect } from "react"

const CampusContext = createContext()

export const TEST_CREDENTIALS = {
  email: "test@campushub.com",
  password: "CampusHub@123"
}

export const CampusProvider = ({ children }) => {
  const [resources, setResources] = useState(() => {
    try {
      const saved = localStorage.getItem("campushub_user_resources")
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [events, setEvents] = useState(() => {
    try {
      const saved = localStorage.getItem("campushub_user_events")
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem("campushub_user_tasks")
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [globalSearch, setGlobalSearch] = useState("")
  const [toastMessage, setToastMessage] = useState(null)

  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("campushub_auth_user")
      return savedUser ? JSON.parse(savedUser) : null
    } catch {
      return null
    }
  })

  const isAuthenticated = Boolean(user)

  useEffect(() => {
    try {
      localStorage.setItem("campushub_user_resources", JSON.stringify(resources))
    } catch {
    }
  }, [resources])

  useEffect(() => {
    try {
      localStorage.setItem("campushub_user_events", JSON.stringify(events))
    } catch {
    }
  }, [events])

  useEffect(() => {
    try {
      localStorage.setItem("campushub_user_tasks", JSON.stringify(tasks))
    } catch {
    }
  }, [tasks])

  const showToast = (message) => {
    setToastMessage(message)
    setTimeout(() => {
      setToastMessage(null)
    }, 3200)
  }

  const login = async (inputEmail, inputPassword) => {
    const trimmedEmail = (inputEmail || "").trim().toLowerCase()
    
    if (
      trimmedEmail === TEST_CREDENTIALS.email.toLowerCase() &&
      inputPassword === TEST_CREDENTIALS.password
    ) {
      const sessionUser = {
        email: TEST_CREDENTIALS.email
      }
      setUser(sessionUser)
      try {
        localStorage.setItem("campushub_auth_user", JSON.stringify(sessionUser))
      } catch {
      }
      return { success: true }
    } else {
      return {
        success: false,
        error: "Invalid email or password."
      }
    }
  }

  const logout = () => {
    setUser(null)
    try {
      localStorage.removeItem("campushub_auth_user")
    } catch {
    }
    showToast("Logged out.")
  }

  const addResource = (newResource) => {
    const formatted = {
      ...newResource,
      id: "r_" + Date.now(),
      downloads: 0,
      time: "Just now",
      uploaderInitial: (newResource.uploader || "S")[0]?.toUpperCase() || "S"
    }
    setResources((prev) => [formatted, ...prev])
    showToast(`Resource "${newResource.title}" added.`)
  }

  const incrementDownloads = (id) => {
    setResources((prev) =>
      prev.map((r) => (r.id === id ? { ...r, downloads: r.downloads + 1 } : r))
    )
    showToast("Download started.")
  }

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const nextState = !t.completed
          return { ...t, completed: nextState }
        }
        return t
      })
    )
  }

  const addTask = (newTask) => {
    const formatted = {
      ...newTask,
      id: "t_" + Date.now(),
      completed: false
    }
    setTasks((prev) => [formatted, ...prev])
    showToast(`Task "${newTask.title}" added.`)
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
    showToast("Task removed.")
  }

  const toggleEventRSVP = (id) => {
    setEvents((prev) =>
      prev.map((ev) => {
        if (ev.id === id) {
          const nextAttending = !ev.isAttending
          const nextCount = nextAttending ? ev.attendeesCount + 1 : Math.max(0, ev.attendeesCount - 1)
          return {
            ...ev,
            isAttending: nextAttending,
            attendeesCount: nextCount
          }
        }
        return ev
      })
    )
  }

  return (
    <CampusContext.Provider
      value={{
        resources,
        events,
        tasks,
        globalSearch,
        setGlobalSearch,
        addResource,
        incrementDownloads,
        toggleTask,
        addTask,
        deleteTask,
        toggleEventRSVP,
        user,
        isAuthenticated,
        login,
        logout,
        showToast,
        toastMessage
      }}
    >
      {children}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-slate-900 text-white px-4 py-2.5 rounded-lg shadow-lg text-sm animate-fade-in border border-slate-800">
          <span className="w-2 h-2 rounded-full bg-blue-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </CampusContext.Provider>
  )
}

export const useCampus = () => {
  const context = useContext(CampusContext)
  if (!context) {
    throw new Error("useCampus must be used within a CampusProvider")
  }
  return context
}
