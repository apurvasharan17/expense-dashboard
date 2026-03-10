import {
    PieChart, Pie, Cell, Tooltip, Legend,
    LineChart, Line, XAxis, YAxis, CartesianGrid,
    ResponsiveContainer
  } from "recharts"
  
  const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4"]
  
  function AnalyticsPage({ expenses }) {
  
    // Category wise data for Pie chart
    const categoryData = expenses.reduce((acc, expense) => {
      const existing = acc.find(item => item.name === expense.category)
      if (existing) {
        existing.value += expense.amount
      } else {
        acc.push({ name: expense.category, value: expense.amount })
      }
      return acc
    }, [])
  
    // Date wise data for Line chart
    const dateData = expenses.reduce((acc, expense) => {
      const existing = acc.find(item => item.date === expense.date)
      if (existing) {
        existing.amount += expense.amount
      } else {
        acc.push({ date: expense.date, amount: expense.amount })
      }
      return acc
    }, []).sort((a, b) => new Date(a.date) - new Date(b.date))
  
    // Summary calculations
    const totalSpend = expenses.reduce((sum, e) => sum + e.amount, 0)
    const avgExpense = Math.round(totalSpend / expenses.length)
    const highestExpense = expenses.reduce((max, e) => e.amount > max.amount ? e : max, expenses[0])
    const mostExpensiveCategory = categoryData.reduce((max, c) => c.value > max.value ? c : max, categoryData[0])
  
    return (
      <div className="flex flex-col gap-8">
  
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-white">Analytics</h1>
          <p className="text-gray-400 mt-1">Deep dive into your spending patterns</p>
        </div>
  
        {/* Summary Row */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
            <p className="text-gray-400 text-sm">Total Expenses</p>
            <p className="text-2xl font-bold text-white mt-1">{expenses.length}</p>
            <p className="text-gray-500 text-xs mt-1">transactions</p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
            <p className="text-gray-400 text-sm">Average Expense</p>
            <p className="text-2xl font-bold text-white mt-1">₹{avgExpense.toLocaleString()}</p>
            <p className="text-gray-500 text-xs mt-1">per transaction</p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
            <p className="text-gray-400 text-sm">Highest Expense</p>
            <p className="text-2xl font-bold text-white mt-1">₹{highestExpense?.amount.toLocaleString()}</p>
            <p className="text-gray-500 text-xs mt-1">{highestExpense?.name}</p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
            <p className="text-gray-400 text-sm">Top Category</p>
            <p className="text-2xl font-bold text-white mt-1">{mostExpensiveCategory?.name}</p>
            <p className="text-gray-500 text-xs mt-1">₹{mostExpensiveCategory?.value.toLocaleString()}</p>
          </div>
        </div>
  
        {/* Charts Row */}
        <div className="grid grid-cols-2 gap-6">
  
          {/* Pie Chart */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-6">Spending by Category</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={110}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#111827",
                    border: "1px solid #374151",
                    borderRadius: "8px",
                    color: "#fff"
                  }}
                  formatter={(value) => [`₹${value.toLocaleString()}`, "Amount"]}
                />
                <Legend
                  formatter={(value) => <span style={{ color: "#9ca3af" }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
  
          {/* Line Chart */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-6">Daily Spending Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dateData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis
                  dataKey="date"
                  tick={{ fill: "#9ca3af", fontSize: 11 }}
                  axisLine={{ stroke: "#374151" }}
                />
                <YAxis
                  tick={{ fill: "#9ca3af", fontSize: 11 }}
                  axisLine={{ stroke: "#374151" }}
                  tickFormatter={(value) => `₹${value / 1000}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#111827",
                    border: "1px solid #374151",
                    borderRadius: "8px",
                    color: "#fff"
                  }}
                  formatter={(value) => [`₹${value.toLocaleString()}`, "Spent"]}
                />
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: "#3b82f6", r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
  
        </div>
  
        {/* Status Breakdown */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-white mb-6">Approval Status Breakdown</h2>
          <div className="grid grid-cols-3 gap-4">
            {["approved", "pending", "rejected"].map(status => {
              const count = expenses.filter(e => e.status === status).length
              const total = expenses.filter(e => e.status === status).reduce((sum, e) => sum + e.amount, 0)
              const percentage = Math.round((count / expenses.length) * 100)
              const colors = {
                approved: "text-green-400 bg-green-500/10 border-green-500/30",
                pending: "text-yellow-400 bg-yellow-500/10 border-yellow-500/30",
                rejected: "text-red-400 bg-red-500/10 border-red-500/30"
              }
              return (
                <div key={status} className={`border rounded-xl p-5 ${colors[status]}`}>
                  <p className="text-sm capitalize font-medium">{status}</p>
                  <p className="text-3xl font-bold mt-2">{count}</p>
                  <p className="text-sm mt-1 opacity-70">₹{total.toLocaleString()}</p>
                  <p className="text-sm mt-1 opacity-70">{percentage}% of total</p>
                </div>
              )
            })}
          </div>
        </div>
  
      </div>
    )
  }
  
  export default AnalyticsPage