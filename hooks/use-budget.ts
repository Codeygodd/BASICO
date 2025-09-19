"use client"

import { useState, useEffect, useCallback } from "react"

export interface BudgetCategory {
  id: string
  name: string
  icon: string
  color: string
  budget: number
  spent: number
}

export interface Expense {
  id: string
  categoryId: string
  amount: number
  description: string
  date: string
  createdAt: string
}

export interface BudgetAlert {
  id: string
  categoryId: string
  type: "warning" | "danger"
  message: string
  percentage: number
  timestamp: string
}

const DEFAULT_CATEGORIES: Omit<BudgetCategory, "id" | "spent">[] = [
  { name: "Groceries", icon: "🛒", color: "bg-chart-2", budget: 400 },
  { name: "Transportation", icon: "🚗", color: "bg-chart-3", budget: 200 },
  { name: "Entertainment", icon: "🎬", color: "bg-primary", budget: 150 },
  { name: "Dining Out", icon: "🍽️", color: "bg-chart-4", budget: 250 },
  { name: "Shopping", icon: "🛍️", color: "bg-chart-5", budget: 300 },
  { name: "Utilities", icon: "⚡", color: "bg-chart-1", budget: 180 },
]

export function useBudget() {
  const [categories, setCategories] = useState<BudgetCategory[]>([])
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [alerts, setAlerts] = useState<BudgetAlert[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Load data from localStorage on mount
  useEffect(() => {
    const savedCategories = localStorage.getItem("basico-budget-categories")
    const savedExpenses = localStorage.getItem("basico-budget-expenses")
    const savedAlerts = localStorage.getItem("basico-budget-alerts")

    if (savedCategories) {
      setCategories(JSON.parse(savedCategories))
    } else {
      // Initialize with default categories
      const defaultCats = DEFAULT_CATEGORIES.map((cat) => ({
        ...cat,
        id: crypto.randomUUID(),
        spent: 0,
      }))
      setCategories(defaultCats)
    }

    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses))
    }

    if (savedAlerts) {
      setAlerts(JSON.parse(savedAlerts))
    }

    setIsLoading(false)
  }, [])

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem("basico-budget-categories", JSON.stringify(categories))
    }
  }, [categories, isLoading])

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem("basico-budget-expenses", JSON.stringify(expenses))
    }
  }, [expenses, isLoading])

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem("basico-budget-alerts", JSON.stringify(alerts))
    }
  }, [alerts, isLoading])

  // Calculate spent amounts and update categories
  useEffect(() => {
    if (!isLoading) {
      const currentMonth = new Date().toISOString().slice(0, 7) // YYYY-MM format

      setCategories((prevCategories) =>
        prevCategories.map((category) => {
          const monthlyExpenses = expenses.filter(
            (expense) => expense.categoryId === category.id && expense.date.startsWith(currentMonth),
          )
          const spent = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0)
          return { ...category, spent }
        }),
      )
    }
  }, [expenses, isLoading])

  // Generate alerts when spending exceeds thresholds
  useEffect(() => {
    if (!isLoading) {
      const newAlerts: BudgetAlert[] = []

      categories.forEach((category) => {
        const percentage = category.budget > 0 ? (category.spent / category.budget) * 100 : 0

        if (percentage >= 100) {
          newAlerts.push({
            id: crypto.randomUUID(),
            categoryId: category.id,
            type: "danger",
            message: `You've exceeded your ${category.name} budget by $${(category.spent - category.budget).toFixed(2)}`,
            percentage,
            timestamp: new Date().toISOString(),
          })
        } else if (percentage >= 80) {
          newAlerts.push({
            id: crypto.randomUUID(),
            categoryId: category.id,
            type: "warning",
            message: `You've used ${percentage.toFixed(0)}% of your ${category.name} budget`,
            percentage,
            timestamp: new Date().toISOString(),
          })
        }
      })

      setAlerts(newAlerts)
    }
  }, [categories, isLoading])

  const addExpense = useCallback((expenseData: Omit<Expense, "id" | "createdAt">) => {
    const newExpense: Expense = {
      ...expenseData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    }
    setExpenses((prev) => [newExpense, ...prev])
  }, [])

  const updateExpense = useCallback((id: string, updates: Partial<Expense>) => {
    setExpenses((prev) => prev.map((expense) => (expense.id === id ? { ...expense, ...updates } : expense)))
  }, [])

  const deleteExpense = useCallback((id: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id))
  }, [])

  const addCategory = useCallback((categoryData: Omit<BudgetCategory, "id" | "spent">) => {
    const newCategory: BudgetCategory = {
      ...categoryData,
      id: crypto.randomUUID(),
      spent: 0,
    }
    setCategories((prev) => [...prev, newCategory])
  }, [])

  const updateCategory = useCallback((id: string, updates: Partial<BudgetCategory>) => {
    setCategories((prev) => prev.map((category) => (category.id === id ? { ...category, ...updates } : category)))
  }, [])

  const deleteCategory = useCallback((id: string) => {
    setCategories((prev) => prev.filter((category) => category.id !== id))
    setExpenses((prev) => prev.filter((expense) => expense.categoryId !== id))
  }, [])

  const getBudgetStats = useCallback(() => {
    const totalBudget = categories.reduce((sum, cat) => sum + cat.budget, 0)
    const totalSpent = categories.reduce((sum, cat) => sum + cat.spent, 0)
    const remaining = totalBudget - totalSpent
    const percentageUsed = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0

    return {
      totalBudget,
      totalSpent,
      remaining,
      percentageUsed,
      categoriesOverBudget: categories.filter((cat) => cat.spent > cat.budget).length,
    }
  }, [categories])

  const getMonthlyExpenses = useCallback(
    (month?: string) => {
      const targetMonth = month || new Date().toISOString().slice(0, 7)
      return expenses.filter((expense) => expense.date.startsWith(targetMonth))
    },
    [expenses],
  )

  const dismissAlert = useCallback((alertId: string) => {
    setAlerts((prev) => prev.filter((alert) => alert.id !== alertId))
  }, [])

  return {
    categories,
    expenses,
    alerts,
    isLoading,
    addExpense,
    updateExpense,
    deleteExpense,
    addCategory,
    updateCategory,
    deleteCategory,
    getBudgetStats,
    getMonthlyExpenses,
    dismissAlert,
  }
}
