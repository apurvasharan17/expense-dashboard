const statusStyles = {
    approved: "bg-green-500/20 text-green-400 border border-green-500/30",
    pending: "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30",
    rejected: "bg-red-500/20 text-red-400 border border-red-500/30",
  }
  
  function ExpensesTable({ expenses }) {
    return (
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <div className="p-6 border-b border-gray-800">
          <h2 className="text-lg font-semibold text-white">Recent Expenses</h2>
          <p className="text-gray-400 text-sm mt-1">All your company transactions</p>
        </div>
        <table className="w-full">
          <thead className="bg-gray-800/50">
            <tr>
              <th className="text-left text-gray-400 text-sm font-medium px-6 py-4">Name</th>
              <th className="text-left text-gray-400 text-sm font-medium px-6 py-4">Category</th>
              <th className="text-left text-gray-400 text-sm font-medium px-6 py-4">Date</th>
              <th className="text-left text-gray-400 text-sm font-medium px-6 py-4">Amount</th>
              <th className="text-left text-gray-400 text-sm font-medium px-6 py-4">Status</th>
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
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
  
  export default ExpensesTable