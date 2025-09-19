"use client"

import { useState, useEffect, useCallback } from "react"

export interface Habit {
  id: string
  name: string
  description?: string
  icon: string
  color: string
  target: number
  unit: string
  frequency: "daily" | "weekly"
  createdAt: string
}

export interface HabitEntry {
  id: string
  habitId: string
  date: string
  value: number
  notes?: string
  createdAt: string
}

const DEFAULT_HABITS: Omit<Habit, "id" | "createdAt">[] = [
  {
    name: "Water Intake",
    description: "Stay hydrated throughout the day",
    icon: "💧",
    color: "bg-blue-500",
    target: 8,
    unit: "glasses",
    frequency: "daily",
  },
  {
    name: "Exercise",
    description: "Physical activity and movement",
    icon: "🏃",
    color: "bg-green-500",
    target: 30,
    unit: "minutes",
    frequency: "daily",
  },
  {
    name: "Reading",
    description: "Read books or articles",
    icon: "📚",
    color: "bg-purple-500",
    target: 20,
    unit: "minutes",
    frequency: "daily",
  },
  {
    name: "Meditation",
    description: "Mindfulness and relaxation",
    icon: "🧘",
    color: "bg-indigo-500",
    target: 10,
    unit: "minutes",
    frequency: "daily",
  },
]

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>([])
  const [entries, setEntries] = useState<HabitEntry[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Load data from localStorage on mount
  useEffect(() => {
    const savedHabits = localStorage.getItem("basico-habits")
    const savedEntries = localStorage.getItem("basico-habit-entries")

    if (savedHabits) {
      setHabits(JSON.parse(savedHabits))
    } else {
      // Initialize with default habits
      const defaultHabits = DEFAULT_HABITS.map((habit) => ({
        ...habit,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      }))
      setHabits(defaultHabits)
    }

    if (savedEntries) {
      setEntries(JSON.parse(savedEntries))
    }

    setIsLoading(false)
  }, [])

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem("basico-habits", JSON.stringify(habits))
    }
  }, [habits, isLoading])

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem("basico-habit-entries", JSON.stringify(entries))
    }
  }, [entries, isLoading])

  const addHabit = useCallback((habitData: Omit<Habit, "id" | "createdAt">) => {
    const newHabit: Habit = {
      ...habitData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    }
    setHabits((prev) => [...prev, newHabit])
  }, [])

  const updateHabit = useCallback((id: string, updates: Partial<Habit>) => {
    setHabits((prev) => prev.map((habit) => (habit.id === id ? { ...habit, ...updates } : habit)))
  }, [])

  const deleteHabit = useCallback((id: string) => {
    setHabits((prev) => prev.filter((habit) => habit.id !== id))
    setEntries((prev) => prev.filter((entry) => entry.habitId !== id))
  }, [])

  const addEntry = useCallback((entryData: Omit<HabitEntry, "id" | "createdAt">) => {
    const newEntry: HabitEntry = {
      ...entryData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    }
    setEntries((prev) => [newEntry, ...prev])
  }, [])

  const updateEntry = useCallback((id: string, updates: Partial<HabitEntry>) => {
    setEntries((prev) => prev.map((entry) => (entry.id === id ? { ...entry, ...updates } : entry)))
  }, [])

  const getTodaysEntry = useCallback(
    (habitId: string) => {
      const today = new Date().toISOString().split("T")[0]
      return entries.find((entry) => entry.habitId === habitId && entry.date === today)
    },
    [entries],
  )

  const getHabitProgress = useCallback(
    (habitId: string, days = 7) => {
      const habit = habits.find((h) => h.id === habitId)
      if (!habit) return []

      const endDate = new Date()
      const startDate = new Date(endDate.getTime() - (days - 1) * 24 * 60 * 60 * 1000)

      const progress = []
      for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
        const dateStr = d.toISOString().split("T")[0]
        const entry = entries.find((e) => e.habitId === habitId && e.date === dateStr)
        const percentage = entry ? Math.min((entry.value / habit.target) * 100, 100) : 0
        progress.push({
          date: dateStr,
          value: entry?.value || 0,
          target: habit.target,
          percentage,
          completed: percentage >= 100,
        })
      }

      return progress
    },
    [habits, entries],
  )

  const getHabitStats = useCallback(() => {
    const today = new Date().toISOString().split("T")[0]
    const todaysEntries = entries.filter((entry) => entry.date === today)
    const completedToday = todaysEntries.filter((entry) => {
      const habit = habits.find((h) => h.id === entry.habitId)
      return habit && entry.value >= habit.target
    }).length

    const streak = habits.map((habit) => {
      let currentStreak = 0
      const today = new Date()

      for (let i = 0; i < 30; i++) {
        const checkDate = new Date(today.getTime() - i * 24 * 60 * 60 * 1000)
        const dateStr = checkDate.toISOString().split("T")[0]
        const entry = entries.find((e) => e.habitId === habit.id && e.date === dateStr)

        if (entry && entry.value >= habit.target) {
          currentStreak++
        } else {
          break
        }
      }

      return { habitId: habit.id, streak: currentStreak }
    })

    const maxStreak = Math.max(...streak.map((s) => s.streak), 0)

    return {
      totalHabits: habits.length,
      completedToday,
      completionRate: habits.length > 0 ? (completedToday / habits.length) * 100 : 0,
      maxStreak,
    }
  }, [habits, entries])

  return {
    habits,
    entries,
    isLoading,
    addHabit,
    updateHabit,
    deleteHabit,
    addEntry,
    updateEntry,
    getTodaysEntry,
    getHabitProgress,
    getHabitStats,
  }
}
