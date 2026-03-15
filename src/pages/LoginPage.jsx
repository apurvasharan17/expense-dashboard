import { useState } from "react"
import { loginUser, registerUser } from "../api"

function LoginPage({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true)
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "employee"
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async () => {
    if (!form.email || !form.password) return
    setLoading(true)
    setError("")

    try {
      let data
      if (isLogin) {
        data = await loginUser(form.email, form.password)
      } else {
        data = await registerUser(form.name, form.email, form.password, form.role)
      }

      if (data.error) {
        setError(data.error)
      } else {
        // Token aur user save karo
        localStorage.setItem("token", data.token)
        localStorage.setItem("user", JSON.stringify(data.user))
        onLogin(data.user)
      }
    } catch (err) {
      setError("Something went wrong. Please try again.")
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white">💰 SpendSmart</h1>
          <p className="text-gray-400 mt-2">Expense Intelligence Platform</p>
        </div>

        {/* Card */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">

          {/* Toggle */}
          <div className="flex bg-gray-800 rounded-lg p-1 mb-6">
            <button
              onClick={() => { setIsLogin(true); setError("") }}
              className={`flex-1 py-2 rounded-md text-sm font-medium transition-all
                ${isLogin ? "bg-blue-600 text-white" : "text-gray-400 hover:text-white"}`}
            >
              Login
            </button>
            <button
              onClick={() => { setIsLogin(false); setError("") }}
              className={`flex-1 py-2 rounded-md text-sm font-medium transition-all
                ${!isLogin ? "bg-blue-600 text-white" : "text-gray-400 hover:text-white"}`}
            >
              Register
            </button>
          </div>

          {/* Form */}
          <div className="flex flex-col gap-4">

            {/* Name — only for register */}
            {!isLogin && (
              <div className="flex flex-col gap-2">
                <label className="text-gray-400 text-sm">Full Name</label>
                <input
                  type="text"
                  placeholder="Apurva Sharan"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
              </div>
            )}

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label className="text-gray-400 text-sm">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <label className="text-gray-400 text-sm">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Role — only for register */}
            {!isLogin && (
              <div className="flex flex-col gap-2">
                <label className="text-gray-400 text-sm">Role</label>
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="employee">Employee</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
            )}

            {/* Error */}
            {error && (
              <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/30 px-4 py-3 rounded-lg">
                ❌ {error}
              </p>
            )}

            {/* Submit */}
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white py-3 rounded-lg font-medium transition-colors mt-2"
            >
              {loading ? "Please wait..." : isLogin ? "Login" : "Create Account"}
            </button>

          </div>

        </div>

        {/* Demo credentials */}
        <div className="mt-4 bg-gray-900 border border-gray-800 rounded-xl p-4">
          <p className="text-gray-400 text-sm font-medium mb-2">Demo Credentials:</p>
          <p className="text-gray-500 text-xs">Admin: apurva@test.com / 123456</p>
          <p className="text-gray-500 text-xs">Employee: beta@test.com / 123456</p>
        </div>

      </div>
    </div>
  )
}

export default LoginPage