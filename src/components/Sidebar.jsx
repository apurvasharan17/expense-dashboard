const navItems = [
  { icon: "📊", label: "Dashboard" },
  { icon: "💸", label: "Expenses" },
  { icon: "📈", label: "Analytics" },
  { icon: "🤖", label: "AI Insights" },
  { icon: "✉️", label: "Negotiations" },
  { icon: "⚙️", label: "Settings" },
]

function Sidebar({ activePage, setActivePage, user, onLogout }) {
  return (
    <div className="w-64 bg-gray-900 min-h-screen p-6 flex flex-col border-r border-gray-800">

      {/* Logo */}
      <div className="mb-10">
        <h1 className="text-2xl font-bold text-white">💰 SpendSmart</h1>
        <p className="text-gray-500 text-sm mt-1">Expense Intelligence</p>
      </div>

      {/* Nav Items */}
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => setActivePage(item.label)}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all duration-200
              ${activePage === item.label
                ? "bg-blue-600 text-white font-semibold"
                : "text-gray-400 hover:bg-gray-800 hover:text-white"
              }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Bottom — User Info + Logout */}
      <div className="mt-auto pt-6 border-t border-gray-800">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-white text-sm font-medium">{user?.name}</p>
            <p className="text-gray-500 text-xs">Admin</p>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="w-full text-left text-red-400 hover:text-red-300 text-sm px-4 py-2 rounded-lg hover:bg-red-500/10 transition-colors"
        >
          🚪 Logout
        </button>
      </div>

    </div>
  )
}

export default Sidebar