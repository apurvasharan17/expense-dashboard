const BASE_URL = "http://localhost:8000/api"

// GET all expenses
export async function fetchExpenses() {
  const response = await fetch(`${BASE_URL}/expenses`)
  const data = await response.json()
  return data
}

// POST new expense
export async function createExpense(expense) {
  const response = await fetch(`${BASE_URL}/expenses`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(expense)
  })
  const data = await response.json()
  return data
}

// PATCH update status
export async function updateExpenseStatus(id, status) {
  const response = await fetch(`${BASE_URL}/expenses/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status })
  })
  const data = await response.json()
  return data
}

// DELETE expense
export async function deleteExpense(id) {
  const response = await fetch(`${BASE_URL}/expenses/${id}`, {
    method: "DELETE"
  })
  const data = await response.json()
  return data
}