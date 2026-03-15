const BASE_URL = "https://expense-backend-1ocy.onrender.com/api"

// Auth helper — token har request mein bhejo
const getHeaders = () => ({
  "Content-Type": "application/json",
  "Authorization": `Bearer ${localStorage.getItem("token")}`
})

// REGISTER
export async function registerUser(name, email, password, role) {
  const response = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password, role })
  })
  return response.json()
}

// LOGIN
export async function loginUser(email, password) {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
  return response.json()
}

// GET all expenses
export async function fetchExpenses() {
  const response = await fetch(`${BASE_URL}/expenses`, {
    headers: getHeaders()
  })
  return response.json()
}

// POST new expense
export async function createExpense(expense) {
  const response = await fetch(`${BASE_URL}/expenses`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(expense)
  })
  return response.json()
}

// PATCH update status
export async function updateExpenseStatus(id, status) {
  const response = await fetch(`${BASE_URL}/expenses/${id}`, {
    method: "PATCH",
    headers: getHeaders(),
    body: JSON.stringify({ status })
  })
  return response.json()
}

// DELETE expense
export async function deleteExpense(id) {
  const response = await fetch(`${BASE_URL}/expenses/${id}`, {
    method: "DELETE",
    headers: getHeaders()
  })
  return response.json()
}