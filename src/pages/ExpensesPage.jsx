import { useState } from "react"
import { categorizeExpense, detectAnomaly } from "../ai"

const categories = ["Software", "Travel", "Food", "Operations", "Marketing", "Other"]

const statusStyles = {
  approved: "bg-green-500/20 text-green-400 border border-green-500/30",
  pending: "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30",
  rejected: "bg-red-500/20 text-red-400 border border-red-500/30",
}

function ExpensesPage({ expenses, addExpense, deleteExpense }) {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    name: "", category: "Software", amount: "", date: ""
  })
  const [aiLoading, setAiLoading] = useState(false)
  const [anomalyWarning, setAnomalyWarning] = useState("")

  // AI auto-categorize when user stops typing name
  const handleNameBlur = async () => {
    if (!form.name) return
    setAiLoading(true)
    try {
      const suggestedCategory = await categorizeExpense(form.name)
      if (categories.includes(suggestedCategory)) {
        setForm(prev => ({ ...prev, category: suggestedCategory }))
      }
    } catch (err) {
      console.error("Categorization failed", err)
    }
    setAiLoading(false)
  }

  const handleSubmit = async () => {
    if (!form.name || !form.amount || !form.date) return

    const newExpense = {
      id: Date.now(),
      name: form.name,
      category: form.category,
      amount: Number(form.amount),
      date: form.date,
      status: "pending"
    }

    // Check for anomaly before saving
    setAiLoading(true)
    try {
      const isAnomaly = await detectAnomaly(expenses, newExpense)
      if (isAnomaly === "yes") {
        setAnomalyWarning(`⚠️ Warning: ₹${Number(form.amount).toLocaleString()} seems unusually high compared to your average expenses!`)
      } else {
        setAnomalyWarning("")
      }
    } catch (err) {
      console.error("Anomaly detection failed", err)
    }
    setAiLoading(false)

    addExpense(newExpense)
    setForm({ name: "", category: "Software", amount: "", date: "" })
    setShowForm(false)
  }

  return (
    <div className="flex flex-col gap-8">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Expenses</h1>
          <p className="text-gray-400 mt-1">Manage all company expenses</p>
        </div>
        <button
          onClick={() => { setShowForm(!showForm); setAnomalyWarning("") }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors"
        >
          + Add Expense
        </button>
      </div>

      {/* Anomaly Warning */}
      {anomalyWarning && (
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl px-6 py-4 text-yellow-400">
          {anomalyWarning}
        </div>
      )}

      {/* Add Expense Form */}
      {showForm && (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-white">New Expense</h2>
            {aiLoading && (
              <span className="text-blue-400 text-sm animate-pulse">🤖 AI thinking...</span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">

            <div className="flex flex-col gap-2">
              <label className="text-gray-400 text-sm">
                Expense Name
                <span className="text-blue-400 ml-2 text-xs">— AI will auto-categorize</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Slack Subscription"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                onBlur={handleNameBlur}
                className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-gray-400 text-sm">
                Category
                {aiLoading && <span className="text-blue-400 ml-2 text-xs animate-pulse">AI selecting...</span>}
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-gray-400 text-sm">Amount (₹)</label>
              <input
                type="number"
                placeholder="e.g. 5000"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-gray-400 text-sm">Date</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={handleSubmit}
              disabled={aiLoading}
              className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
            >
              {aiLoading ? "Processing..." : "Save Expense"}
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="bg-gray-800 hover:bg-gray-700 text-gray-300 px-6 py-2.5 rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Expenses Table */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-800/50">
            <tr>
              <th className="text-left text-gray-400 text-sm font-medium px-6 py-4">Name</th>
              <th className="text-left text-gray-400 text-sm font-medium px-6 py-4">Category</th>
              <th className="text-left text-gray-400 text-sm font-medium px-6 py-4">Date</th>
              <th className="text-left text-gray-400 text-sm font-medium px-6 py-4">Amount</th>
              <th className="text-left text-gray-400 text-sm font-medium px-6 py-4">Status</th>
              <th className="text-left text-gray-400 text-sm font-medium px-6 py-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense, index) => (
              <tr
                key={expense.id}
                className={`border-t border-gray-800 hover:bg-gray-800/40 transition-colors
                  ${index % 2 === 0 ? "bg-transparent" : "bg-gray-800/20"}`}
              >
                <td className="px-6 py-4 text-white font-medium">{expense.name}</td>
                <td className="px-6 py-4">
                  <span className="text-gray-300 bg-gray-800 px-3 py-1 rounded-full text-sm">
                    {expense.category}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-400 text-sm">{expense.date}</td>
                <td className="px-6 py-4 text-white font-semibold">₹{expense.amount.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[expense.status]}`}>
                    {expense.status.charAt(0).toUpperCase() + expense.status.slice(1)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => deleteExpense(expense.id)}
                    className="text-red-400 hover:text-red-300 text-sm transition-colors"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  )
}

export default ExpensesPage