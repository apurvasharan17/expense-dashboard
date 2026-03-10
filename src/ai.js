import Groq from "groq-sdk"

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true
})

export async function categorizeExpense(expenseName) {
  const response = await groq.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: [
      {
        role: "system",
        content: `You are an expense categorization assistant. 
        Given an expense name, pick EXACTLY ONE category from this list:
        Software, Travel, Food, Operations, Marketing, Other
        Reply with ONLY the category name. No explanation, no punctuation.`
      },
      {
        role: "user",
        content: expenseName
      }
    ],
    max_tokens: 10
  })

  return response.choices[0].message.content.trim()
}

export async function detectAnomaly(expenses, newExpense) {
  const avgAmount = expenses.reduce((sum, e) => sum + e.amount, 0) / expenses.length

  const response = await groq.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: [
      {
        role: "system",
        content: `You are a financial anomaly detection assistant.
        Reply with ONLY "yes" or "no". Nothing else.`
      },
      {
        role: "user",
        content: `Company average expense: ₹${Math.round(avgAmount)}. 
        New expense: "${newExpense.name}" for ₹${newExpense.amount}. 
        Is this unusually high?`
      }
    ],
    max_tokens: 5
  })

  return response.choices[0].message.content.trim().toLowerCase()
}

export async function generateNegotiationEmail(vendorName, currentPrice, category) {
  const response = await groq.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: [
      {
        role: "system",
        content: `You are a professional procurement assistant who writes 
        concise vendor negotiation emails to get better pricing or discounts.
        Write formal but friendly emails. Keep it under 150 words.`
      },
      {
        role: "user",
        content: `Write a negotiation email to ${vendorName}. 
        We currently pay ₹${currentPrice} per month for their ${category} service.
        Ask for a 20% discount or better pricing. 
        Company name is SpendSmart.`
      }
    ],
    max_tokens: 300
  })

  return response.choices[0].message.content.trim()
}

export async function analyzeExpenses(expenses, companyInfo) {
  const expenseSummary = expenses.map(e =>
    `${e.name} - ₹${e.amount} - ${e.category} - ${e.status}`
  ).join("\n")

  const totalSpend = expenses.reduce((sum, e) => sum + e.amount, 0)

  const response = await groq.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: [
      {
        role: "system",
        content: `You are a smart financial advisor for a company.
        Analyze expense data and give exactly 4 specific, actionable insights.
        Format your response as JSON array like this:
        [
          {
            "type": "warning",
            "title": "Short title here",
            "description": "Detailed insight here",
            "saving": "Estimated saving amount or empty string"
          }
        ]
        Types can be: "warning", "success", "tip"
        Be specific with numbers. Only respond with the JSON array, nothing else.`
      },
      {
        role: "user",
        content: `Company: ${companyInfo.name}
Industry: ${companyInfo.industry}
Employees: ${companyInfo.employees}
Monthly Budget: ₹${companyInfo.budget}
Total Spend This Month: ₹${totalSpend}

Expenses:
${expenseSummary}

Give 4 actionable insights based on the budget and company size.`
      }
    ],
    max_tokens: 800
  })

  const text = response.choices[0].message.content.trim()
  return JSON.parse(text)
}