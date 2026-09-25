import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useCampus, TEST_CREDENTIALS } from "./context/CampusContext"
import { EyeIcon, EyeOffIcon } from "./components/Icons"

const Login = () => {
  const navigate = useNavigate()
  const { login, showToast } = useCampus()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [fieldErrors, setFieldErrors] = useState({})

  const validate = () => {
    const errs = {}
    const trimmedEmail = email.trim()

    if (!trimmedEmail) {
      errs.email = "Please enter your email."
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errs.email = "Please enter a valid email address."
    }

    if (!password) {
      errs.password = "Please enter your password."
    }

    setFieldErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMessage("")

    if (!validate()) {
      return
    }

    setIsLoading(true)

    try {
      const result = await login(email, password)

      if (result.success) {
        navigate("/")
      } else {
        setErrorMessage(result.error || "Invalid email or password.")
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleForgotPassword = (e) => {
    e.preventDefault()
    showToast("Password reset instructions will be sent if the email is registered.")
  }

  const handleSignUpClick = (e) => {
    e.preventDefault()
    showToast("Student accounts are provisioned by your campus administrator.")
  }

  const fillTestCredentials = () => {
    setEmail(TEST_CREDENTIALS.email)
    setPassword(TEST_CREDENTIALS.password)
    setErrorMessage("")
    setFieldErrors({})
  }

  return (
    <div className="min-h-screen bg-[#fafcff] flex items-center justify-center p-6 sm:p-12">
      <div className="w-full max-w-md space-y-7">
        <div className="space-y-2">
          <Link to="/" className="text-xl font-bold tracking-tight text-slate-900 inline-block hover:text-blue-600 transition">
            CampusHub
          </Link>

          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight pt-1">
            Welcome back
          </h1>

          <p className="text-sm text-slate-500 font-normal">
            Log in to continue to your campus.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {errorMessage && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs font-medium text-rose-600 flex items-center gap-2 animate-fade-in">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block text-xs font-semibold text-slate-700 uppercase tracking-wider"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (errorMessage) setErrorMessage("")
                if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: "" }))
              }}
              className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 transition ${
                fieldErrors.email
                  ? "border-rose-300 focus:ring-rose-500 focus:border-rose-500"
                  : "border-slate-200 focus:ring-blue-500 focus:border-blue-500"
              }`}
            />
            {fieldErrors.email && (
              <p className="text-xs text-rose-500 font-medium">{fieldErrors.email}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="block text-xs font-semibold text-slate-700 uppercase tracking-wider"
              >
                Password
              </label>
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-xs font-medium text-blue-600 hover:text-blue-700 hover:underline cursor-pointer"
              >
                Forgot password?
              </button>
            </div>

            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  if (errorMessage) setErrorMessage("")
                  if (fieldErrors.password) setFieldErrors((prev) => ({ ...prev, password: "" }))
                }}
                className={`w-full pl-3.5 pr-10 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 transition ${
                  fieldErrors.password
                    ? "border-rose-300 focus:ring-rose-500 focus:border-rose-500"
                    : "border-slate-200 focus:ring-blue-500 focus:border-blue-500"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOffIcon className="w-4 h-4 text-slate-500" />
                ) : (
                  <EyeIcon className="w-4 h-4 text-slate-500" />
                )}
              </button>
            </div>
            {fieldErrors.password && (
              <p className="text-xs text-rose-500 font-medium">{fieldErrors.password}</p>
            )}
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-lg shadow-xs hover:shadow transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <svg
                    className="animate-spin h-4 w-4 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  <span>Logging in...</span>
                </>
              ) : (
                <span>Log In</span>
              )}
            </button>
          </div>
        </form>

        <div className="text-center pt-1">
          <p className="text-xs text-slate-600">
            Don&apos;t have an account?{" "}
            <button
              onClick={handleSignUpClick}
              className="font-semibold text-blue-600 hover:text-blue-700 hover:underline cursor-pointer"
            >
              Sign up
            </button>
          </p>
        </div>

        <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-600 space-y-1">
          <div className="flex items-center justify-between font-semibold text-slate-700">
            <span>Frontend Test Credentials:</span>
            <button
              type="button"
              onClick={fillTestCredentials}
              className="text-blue-600 hover:underline text-[11px] font-medium cursor-pointer"
            >
              Auto-fill
            </button>
          </div>
          <p className="text-slate-500 font-mono text-[11px]">
            Email: <span className="text-slate-800">{TEST_CREDENTIALS.email}</span>
          </p>
          <p className="text-slate-500 font-mono text-[11px]">
            Password: <span className="text-slate-800">{TEST_CREDENTIALS.password}</span>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
