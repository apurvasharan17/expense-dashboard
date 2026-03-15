import { useState, useEffect } from "react"
import Sidebar from "./components/Sidebar"
import Dashboard from "./pages/Dashboard"
import ExpensesPage from "./pages/ExpensesPage"
import NegotiationsPage from "./pages/NegotiationsPage"
import AnalyticsPage from "./pages/AnalyticsPage"
import AIInsightsPage from "./pages/AIInsightsPage"
import SettingsPage from "./pages/SettingsPage"
import LoginPage from "./pages/LoginPage"
import {
  fetchExpenses,
  createExpense,
  updateExpenseStatus,
  deleteExpense
} from "./api"

function App() {
  const [activePage, setActivePage] = useState("Dashboard")
  const [expenses, setExpenses] = useState([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const savedUser = localStorage.getItem("user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    if (user) loadExpenses()
  }, [user])

  const loadExpenses = async () => {
    try {
      const data = await fetchExpenses()
      setExpenses(data)
    } catch (err) {
      console.error("Failed to fetch expenses", err)
    }
  }

  const handleLogin = (userData) => {
    setUser(userData)
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    setUser(null)
    setExpenses([])
    setActivePage("Dashboard")
  }

  const addExpense = async (newExpense) => {
    try {
      const saved = await createExpense(newExpense)
      setExpenses([...expenses, saved])
    } catch (err) {
      console.error("Failed to add expense", err)
    }
  }

  const handleDeleteExpense = async (id) => {
    try {
      await deleteExpense(id)
      setExpenses(expenses.filter(e => e.id !== id))
    } catch (err) {
      console.error("Failed to delete expense", err)
    }
  }

  const handleUpdateExpenseStatus = async (id, newStatus) => {
    try {
      await updateExpenseStatus(id, newStatus)
      setExpenses(expenses.map(e =>
        e.id === id ? { ...e, status: newStatus } : e
      ))
    } catch (err) {
      console.error("Failed to update status", err)
    }
  }

  if (loading) {
    return (
      <div className="bg-gray-950 min-h-screen flex items-center justify-center">
        <p className="text-white text-xl animate-pulse">Loading SpendSmart... ⏳</p>
      </div>
    )
  }

  if (!user) {
    return <LoginPage onLogin={handleLogin} />
  }

  return (
    <div className="flex bg-gray-950 min-h-screen text-white">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        user={user}
        onLogout={handleLogout}
      />
      <main className="flex-1 p-8 overflow-y-auto">
        {activePage === "Dashboard" && <Dashboard expenses={expenses} />}
        {activePage === "Expenses" && (
          <ExpensesPage
            expenses={expenses}
            addExpense={addExpense}
            deleteExpense={handleDeleteExpense}
            updateExpenseStatus={handleUpdateExpenseStatus}
          />
        )}
        {activePage === "Negotiations" && <NegotiationsPage />}
        {activePage === "Analytics" && <AnalyticsPage expenses={expenses} />}
        {activePage === "AI Insights" && <AIInsightsPage expenses={expenses} />}
        {activePage === "Settings" && <SettingsPage />}
      </main>
    </div>
  )
}

export default App