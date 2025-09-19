"use client"

import { useState, useEffect } from "react"
import { useTasks } from "./use-tasks"
import { useBudget } from "./use-budget"
import { useCurrency } from "./use-currency"

export interface DashboardStats {
  tasks: {
    total: number
    completed: number
    pending: number
    overdue: number
    completionRate: number
  }
  budget: {
    totalBudget: number
    totalSpent: number
    remaining: number
    percentageUsed: number
    categoriesOverBudget: number
  }
  currency: {
    conversionsToday: number
    conversionsThisWeek: number
    mostUsedPair: string
  }
  productivity: {
    score: number
    trend: "up" | "down" | "stable"
    weeklyTaskCompletion: number[]
    weeklySpending: number[]
  }
}

export function useDashboardAnalytics() {
  const { tasks, getTaskStats } = useTasks()
  const { getBudgetStats, getMonthlyExpenses } = useBudget()
  const { history: currencyHistory } = useCurrency()
  const [analytics, setAnalytics] = useState<DashboardStats | null>(null)

  useEffect(() => {
    const calculateAnalytics = () => {
      const taskStats = getTaskStats()
      const budgetStats = getBudgetStats()

      // Currency analytics
      const today = new Date().toISOString().split("T")[0]
      const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]

      const conversionsToday = currencyHistory.filter((conv) => conv.timestamp.split("T")[0] === today).length

      const conversionsThisWeek = currencyHistory.filter((conv) => conv.timestamp.split("T")[0] >= weekAgo).length

      // Find most used currency pair
      const pairCounts: Record<string, number> = {}
      currencyHistory.forEach((conv) => {
        const pair = `${conv.from.code}/${conv.to.code}`
        pairCounts[pair] = (pairCounts[pair] || 0) + 1
      })
      const mostUsedPair = Object.keys(pairCounts).reduce((a, b) => (pairCounts[a] > pairCounts[b] ? a : b), "USD/EUR")

      // Productivity score calculation
      const completionRate = taskStats.total > 0 ? (taskStats.completed / taskStats.total) * 100 : 0
      const budgetHealth = budgetStats.totalBudget > 0 ? Math.max(0, 100 - budgetStats.percentageUsed) : 100
      const productivityScore = Math.round(completionRate * 0.6 + budgetHealth * 0.4)

      // Weekly data for charts (simulated for demo)
      const weeklyTaskCompletion = Array.from({ length: 7 }, (_, i) => {
        const baseCompletion = Math.max(0, completionRate + (Math.random() - 0.5) * 20)
        return Math.min(100, baseCompletion)
      })

      const monthlyExpenses = getMonthlyExpenses()
      const avgDailySpending =
        monthlyExpenses.length > 0 ? monthlyExpenses.reduce((sum, exp) => sum + exp.amount, 0) / 30 : 0

      const weeklySpending = Array.from({ length: 7 }, (_, i) => {
        return Math.max(0, avgDailySpending + (Math.random() - 0.5) * avgDailySpending * 0.5)
      })

      // Determine trend
      const recentCompletion = weeklyTaskCompletion.slice(-3).reduce((a, b) => a + b, 0) / 3
      const earlierCompletion = weeklyTaskCompletion.slice(0, 3).reduce((a, b) => a + b, 0) / 3
      const trend =
        recentCompletion > earlierCompletion + 5 ? "up" : recentCompletion < earlierCompletion - 5 ? "down" : "stable"

      setAnalytics({
        tasks: {
          ...taskStats,
          completionRate,
        },
        budget: budgetStats,
        currency: {
          conversionsToday,
          conversionsThisWeek,
          mostUsedPair,
        },
        productivity: {
          score: productivityScore,
          trend,
          weeklyTaskCompletion,
          weeklySpending,
        },
      })
    }

    calculateAnalytics()
  }, [tasks, currencyHistory]) // Only include stable primitive values, not functions

  return analytics
}
