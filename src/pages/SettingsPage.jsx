import { useState } from "react"

function SettingsPage() {
  const [profile, setProfile] = useState({
    name: "Apurva",
    email: "apurva@spendsmart.com",
    role: "Admin"
  })

  const [currency, setCurrency] = useState("INR")
  const [theme, setTheme] = useState("dark")
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const currencies = [
    { code: "INR", symbol: "₹", name: "Indian Rupee" },
    { code: "USD", symbol: "$", name: "US Dollar" },
    { code: "EUR", symbol: "€", name: "Euro" },
    { code: "GBP", symbol: "£", name: "British Pound" },
  ]

  return (
    <div className="flex flex-col gap-8 max-w-2xl">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Settings</h1>
        <p className="text-gray-400 mt-1">Manage your account preferences</p>
      </div>

      {/* Profile Settings */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col gap-5">
        <h2 className="text-lg font-semibold text-white">Profile Settings</h2>

        {/* Avatar */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold">
            {profile.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-white font-medium">{profile.name}</p>
            <p className="text-gray-400 text-sm">{profile.role}</p>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-gray-400 text-sm">Full Name</label>
          <input
            type="text"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-gray-400 text-sm">Email</label>
          <input
            type="email"
            value={profile.email}
            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
            className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-gray-400 text-sm">Role</label>
          <select
            value={profile.role}
            onChange={(e) => setProfile({ ...profile, role: e.target.value })}
            className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500"
          >
            <option>Admin</option>
            <option>Manager</option>
            <option>Employee</option>
          </select>
        </div>
      </div>

      {/* Currency Settings */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col gap-5">
        <h2 className="text-lg font-semibold text-white">Currency</h2>
        <div className="grid grid-cols-2 gap-3">
          {currencies.map(c => (
            <button
              key={c.code}
              onClick={() => setCurrency(c.code)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg border transition-all
                ${currency === c.code
                  ? "border-blue-500 bg-blue-500/10 text-white"
                  : "border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600"
                }`}
            >
              <span className="text-xl font-bold">{c.symbol}</span>
              <div className="text-left">
                <p className="text-sm font-medium">{c.code}</p>
                <p className="text-xs opacity-70">{c.name}</p>
              </div>
              {currency === c.code && (
                <span className="ml-auto text-blue-400">✓</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Theme Settings */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col gap-5">
        <h2 className="text-lg font-semibold text-white">Theme</h2>
        <div className="grid grid-cols-2 gap-3">

          {/* Dark Theme */}
          <button
            onClick={() => setTheme("dark")}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg border transition-all
              ${theme === "dark"
                ? "border-blue-500 bg-blue-500/10 text-white"
                : "border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600"
              }`}
          >
            <span className="text-xl">🌙</span>
            <div className="text-left">
              <p className="text-sm font-medium">Dark</p>
              <p className="text-xs opacity-70">Easy on eyes</p>
            </div>
            {theme === "dark" && <span className="ml-auto text-blue-400">✓</span>}
          </button>

          {/* Light Theme */}
          <button
            onClick={() => setTheme("light")}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg border transition-all
              ${theme === "light"
                ? "border-blue-500 bg-blue-500/10 text-white"
                : "border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600"
              }`}
          >
            <span className="text-xl">☀️</span>
            <div className="text-left">
              <p className="text-sm font-medium">Light</p>
              <p className="text-xs opacity-70">Classic look</p>
            </div>
            {theme === "light" && <span className="ml-auto text-blue-400">✓</span>}
          </button>

        </div>

        {/* Theme Preview */}
        <div className={`rounded-lg p-4 border transition-all ${theme === "dark" ? "bg-gray-950 border-gray-800" : "bg-white border-gray-200"}`}>
          <p className={`text-sm font-medium ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
            Preview — {theme === "dark" ? "Dark Mode" : "Light Mode"}
          </p>
          <p className={`text-xs mt-1 ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}>
            This is how your dashboard will look
          </p>
        </div>
      </div>

      {/* Save Button */}
      <button
        onClick={handleSave}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors w-fit"
      >
        {saved ? "✅ Saved!" : "Save Changes"}
      </button>

    </div>
  )
}

export default SettingsPage