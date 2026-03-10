import StatsCard from "../components/StatsCard"
import ExpensesTable from "../components/ExpensesTable"
import SpendingChart from "../components/SpendingChart"

function Dashboard({ expenses }) {
  const totalSpend = expenses.reduce((sum, e) => sum + e.amount, 0)
  const pendingCount = expenses.filter(e => e.status === "pending").length
  const approvedCount = expenses.filter(e => e.status === "approved").length
  const softwareSpend = expenses
    .filter(e => e.category === "Software")
    .reduce((sum, e) => sum + e.amount, 0)

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-400 mt-1">Here's what's happening with your spending</p>
      </div>

      <div className="grid grid-cols-4 gap-6">
  <StatsCard
    title="Total Spend"
    value={`₹${totalSpend.toLocaleString()}`}
    icon="💸"
    subtitle={`${expenses.length} transactions`}
  />
  <StatsCard
    title="Pending Approvals"
    value={pendingCount}
    icon="⏳"
    subtitle="Awaiting manager review"
  />
  <StatsCard
    title="Approved"
    value={approvedCount}
    icon="✅"
    subtitle="Processed expenses"
  />
  <StatsCard
    title="Software Spend"
    value={`₹${softwareSpend.toLocaleString()}`}
    icon="💻"
    subtitle="Tools & subscriptions"
  />
</div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          <SpendingChart expenses={expenses} />
        </div>
        <div className="col-span-1 bg-gray-900 border border-gray-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Top Categories</h2>
          {["Software", "Travel", "Food", "Operations"].map(cat => {
            const total = expenses
              .filter(e => e.category === cat)
              .reduce((sum, e) => sum + e.amount, 0)
            return (
              <div key={cat} className="flex justify-between items-center py-3 border-b border-gray-800 last:border-0">
                <span className="text-gray-400">{cat}</span>
                <span className="text-white font-semibold">₹{total.toLocaleString()}</span>
              </div>
            )
          })}
        </div>
      </div>

      <ExpensesTable expenses={expenses} />
    </div>
  )
}

export default Dashboard