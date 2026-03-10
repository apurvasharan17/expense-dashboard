import { useState } from "react"
import { analyzeExpenses } from "../ai"

const typeStyles = {
  warning: {
    container: "bg-yellow-500/10 border-yellow-500/30",
    icon: "⚠️",
    badge: "bg-yellow-500/20 text-yellow-400",
    label: "Warning"
  },
  success: {
    container: "bg-green-500/10 border-green-500/30",
    icon: "✅",
    badge: "bg-green-500/20 text-green-400",
    label: "Good"
  },
  tip: {
    container: "bg-blue-500/10 border-blue-500/30",
    icon: "💡",
    badge: "bg-blue-500/20 text-blue-400",
    label: "Tip"
  }
}

function AIInsightsPage({ expenses }) {
  const [insights, setInsights] = useState([])
  const [loading, setLoading] = useState(false)
  const [analyzed, setAnalyzed] = useState(false)

  const [companyInfo, setCompanyInfo] = useState({
    name: "SpendSmart",
    industry: "Technology",
    employees: "50",
    budget: "100000"
  })

  const handleAnalyze = async () => {
    setLoading(true)
    setInsights([])
    try {
      const result = await analyzeExpenses(expenses,companyInfo)
      setInsights(result)
      setAnalyzed(true)
    } catch (err) {
      console.error("Analysis failed", err)
    }
    setLoading(false)
  }

  const totalSpend = expenses.reduce((sum, e) => sum + e.amount, 0)
  const categories = [...new Set(expenses.map(e => e.category))]

  return (
    <div className="flex flex-col gap-8">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">AI Insights</h1>
        <p className="text-gray-400 mt-1">Let AI analyze your spending and suggest savings</p>
      </div>

      {/* Expense Summary Card */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Current Expense Summary</h2>
        <div className="grid grid-cols-3 gap-6">
          <div>
            <p className="text-gray-400 text-sm">Total Transactions</p>
            <p className="text-2xl font-bold text-white mt-1">{expenses.length}</p>
          </div>
          <div>
            <p className="text-gray-400 text-sm">Total Spend</p>
            <p className="text-2xl font-bold text-white mt-1">₹{totalSpend.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-gray-400 text-sm">Categories</p>
            <p className="text-2xl font-bold text-white mt-1">{categories.length}</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map(cat => (
            <span key={cat} className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm">
              {cat}
            </span>
          ))}
        </div>
        {/* Company Info */}
<div className="grid grid-cols-2 gap-4 mt-4">
  <div className="flex flex-col gap-2">
    <label className="text-gray-400 text-sm">Company Name</label>
    <input
      type="text"
      value={companyInfo.name}
      onChange={(e) => setCompanyInfo({ ...companyInfo, name: e.target.value })}
      className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500"
    />
  </div>
  <div className="flex flex-col gap-2">
    <label className="text-gray-400 text-sm">Industry</label>
    <input
      type="text"
      value={companyInfo.industry}
      onChange={(e) => setCompanyInfo({ ...companyInfo, industry: e.target.value })}
      className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500"
    />
  </div>
  <div className="flex flex-col gap-2">
    <label className="text-gray-400 text-sm">Number of Employees</label>
    <input
      type="number"
      value={companyInfo.employees}
      onChange={(e) => setCompanyInfo({ ...companyInfo, employees: e.target.value })}
      className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500"
    />
  </div>
  <div className="flex flex-col gap-2">
    <label className="text-gray-400 text-sm">Monthly Budget (₹)</label>
    <input
      type="number"
      value={companyInfo.budget}
      onChange={(e) => setCompanyInfo({ ...companyInfo, budget: e.target.value })}
      className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500"
    />
  </div>
</div>

        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="mt-6 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-medium transition-colors"
        >
          {loading ? "🤖 AI Analyzing..." : "✨ Analyze My Expenses"}
        </button>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-12 flex flex-col items-center gap-4">
          <p className="text-blue-400 text-lg animate-pulse">🤖 AI is analyzing your expenses...</p>
          <p className="text-gray-500 text-sm">This may take a few seconds</p>
        </div>
      )}

      {/* Insights */}
      {analyzed && !loading && (
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold text-white">
            AI Found {insights.length} Insights
          </h2>
          {insights.map((insight, index) => {
            const style = typeStyles[insight.type] || typeStyles.tip
            return (
              <div
                key={index}
                className={`border rounded-xl p-6 flex gap-4 ${style.container}`}
              >
                {/* Icon */}
                <span className="text-2xl">{style.icon}</span>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-white font-semibold">{insight.title}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${style.badge}`}>
                      {style.label}
                    </span>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">{insight.description}</p>
                  {insight.saving && (
                    <p className="text-green-400 text-sm font-medium mt-2">
                      💰 Potential saving: {insight.saving}
                    </p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Empty state — before analysis */}
      {!analyzed && !loading && (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-12 flex flex-col items-center gap-3">
          <p className="text-4xl">🤖</p>
          <p className="text-white font-medium">Ready to analyze your expenses</p>
          <p className="text-gray-500 text-sm text-center">
            Click "Analyze My Expenses" above and AI will give you<br />
            personalized insights to reduce costs
          </p>
        </div>
      )}

    </div>
  )
}

export default AIInsightsPage