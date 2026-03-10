import { useState } from "react"
import { generateNegotiationEmail } from "../ai"

const categories = ["Software", "Travel", "Food", "Operations", "Marketing", "Other"]

function NegotiationsPage() {
  const [form, setForm] = useState({
    vendorName: "",
    currentPrice: "",
    category: "Software"
  })
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleGenerate = async () => {
    if (!form.vendorName || !form.currentPrice) return
    setLoading(true)
    setEmail("")
    try {
      const result = await generateNegotiationEmail(
        form.vendorName,
        form.currentPrice,
        form.category
      )
      setEmail(result)
    } catch (err) {
      console.error("Email generation failed", err)
    }
    setLoading(false)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex flex-col gap-8">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">AI Negotiations</h1>
        <p className="text-gray-400 mt-1">Generate vendor negotiation emails using AI</p>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl px-6 py-4">
        <p className="text-blue-400 text-sm">
          🤖 AI will write a professional email to negotiate better pricing with your vendors — just fill in the details below.
        </p>
      </div>

      {/* Form + Output — side by side */}
      <div className="grid grid-cols-2 gap-6">

        {/* Left — Input Form */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col gap-5">
          <h2 className="text-lg font-semibold text-white">Vendor Details</h2>

          <div className="flex flex-col gap-2">
            <label className="text-gray-400 text-sm">Vendor Name</label>
            <input
              type="text"
              placeholder="e.g. Zoom, Slack, AWS"
              value={form.vendorName}
              onChange={(e) => setForm({ ...form, vendorName: e.target.value })}
              className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-gray-400 text-sm">Current Monthly Price (₹)</label>
            <input
              type="number"
              placeholder="e.g. 12000"
              value={form.currentPrice}
              onChange={(e) => setForm({ ...form, currentPrice: e.target.value })}
              className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-gray-400 text-sm">Category</label>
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

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-medium transition-colors mt-2"
          >
            {loading ? "🤖 AI Writing Email..." : "✨ Generate Email"}
          </button>
        </div>

        {/* Right — Generated Email */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Generated Email</h2>
            {email && (
              <button
                onClick={handleCopy}
                className="text-sm bg-gray-800 hover:bg-gray-700 text-gray-300 px-4 py-1.5 rounded-lg transition-colors"
              >
                {copied ? "✅ Copied!" : "📋 Copy"}
              </button>
            )}
          </div>

          {/* Empty state */}
          {!email && !loading && (
            <div className="flex-1 flex items-center justify-center">
              <p className="text-gray-600 text-center">
                Fill in vendor details and click<br />"Generate Email" to get started
              </p>
            </div>
          )}

          {/* Loading state */}
          {loading && (
            <div className="flex-1 flex items-center justify-center">
              <p className="text-blue-400 animate-pulse">🤖 AI is writing your email...</p>
            </div>
          )}

          {/* Email output */}
          {email && (
            <div className="bg-gray-800 rounded-lg p-4 text-gray-300 text-sm leading-relaxed whitespace-pre-wrap flex-1">
              {email}
            </div>
          )}
        </div>

      </div>

    </div>
  )
}

export default NegotiationsPage