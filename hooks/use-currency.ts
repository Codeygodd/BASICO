"use client"

import { useState, useEffect, useCallback } from "react"

export interface Currency {
  code: string
  name: string
  symbol: string
  flag: string
}

export interface ExchangeRate {
  from: string
  to: string
  rate: number
  timestamp: string
}

export interface ConversionHistory {
  id: string
  from: Currency
  to: Currency
  amount: number
  result: number
  rate: number
  timestamp: string
}

// Popular currencies with their symbols and flags
export const CURRENCIES: Currency[] = [
  { code: "USD", name: "US Dollar", symbol: "$", flag: "🇺🇸" },
  { code: "EUR", name: "Euro", symbol: "€", flag: "🇪🇺" },
  { code: "GBP", name: "British Pound", symbol: "£", flag: "🇬🇧" },
  { code: "JPY", name: "Japanese Yen", symbol: "¥", flag: "🇯🇵" },
  { code: "CAD", name: "Canadian Dollar", symbol: "C$", flag: "🇨🇦" },
  { code: "AUD", name: "Australian Dollar", symbol: "A$", flag: "🇦🇺" },
  { code: "CHF", name: "Swiss Franc", symbol: "CHF", flag: "🇨🇭" },
  { code: "CNY", name: "Chinese Yuan", symbol: "¥", flag: "🇨🇳" },
  { code: "INR", name: "Indian Rupee", symbol: "₹", flag: "🇮🇳" },
  { code: "KRW", name: "South Korean Won", symbol: "₩", flag: "🇰🇷" },
  { code: "BRL", name: "Brazilian Real", symbol: "R$", flag: "🇧🇷" },
  { code: "MXN", name: "Mexican Peso", symbol: "$", flag: "🇲🇽" },
]

// Simulated exchange rates (in a real app, you'd fetch from an API like exchangerate-api.com)
const MOCK_RATES: Record<string, Record<string, number>> = {
  USD: {
    EUR: 0.92,
    GBP: 0.79,
    JPY: 149.5,
    CAD: 1.36,
    AUD: 1.52,
    CHF: 0.88,
    CNY: 7.24,
    INR: 83.12,
    KRW: 1329.5,
    BRL: 4.95,
    MXN: 17.08,
  },
  EUR: {
    USD: 1.09,
    GBP: 0.86,
    JPY: 162.8,
    CAD: 1.48,
    AUD: 1.65,
    CHF: 0.96,
    CNY: 7.88,
    INR: 90.45,
    KRW: 1447.2,
    BRL: 5.39,
    MXN: 18.6,
  },
  // Add more base currencies as needed
}

export function useCurrency() {
  const [rates, setRates] = useState<Record<string, Record<string, number>>>(MOCK_RATES)
  const [history, setHistory] = useState<ConversionHistory[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("basico-currency-history")
      return saved ? JSON.parse(saved) : []
    }
    return []
  })
  const [isLoading, setIsLoading] = useState(false)
  const [lastUpdated, setLastUpdated] = useState<string>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("basico-rates-updated") || new Date().toISOString()
    }
    return new Date().toISOString()
  })

  // Simulate fetching exchange rates
  const fetchRates = useCallback(async () => {
    setIsLoading(true)
    try {
      // In a real app, you'd fetch from an API
      // const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD')
      // const data = await response.json()

      // Simulate API delay and slight rate fluctuations
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const updatedRates = { ...MOCK_RATES }
      // Add small random fluctuations to simulate real market changes
      Object.keys(updatedRates).forEach((base) => {
        Object.keys(updatedRates[base]).forEach((target) => {
          const currentRate = updatedRates[base][target]
          const fluctuation = (Math.random() - 0.5) * 0.02 // ±1% fluctuation
          updatedRates[base][target] = Math.round(currentRate * (1 + fluctuation) * 10000) / 10000
        })
      })

      setRates(updatedRates)
      const now = new Date().toISOString()
      setLastUpdated(now)
      localStorage.setItem("basico-rates-updated", now)
    } catch (error) {
      console.error("Failed to fetch exchange rates:", error)
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Auto-refresh rates every 5 minutes
  useEffect(() => {
    const interval = setInterval(fetchRates, 5 * 60 * 1000)
    return () => clearInterval(interval)
  }, []) // fetchRates is stable with empty deps, so we can safely omit it

  const getExchangeRate = useCallback(
    (from: string, to: string): number => {
      if (from === to) return 1

      // Direct rate
      if (rates[from] && rates[from][to]) {
        return rates[from][to]
      }

      // Inverse rate
      if (rates[to] && rates[to][from]) {
        return 1 / rates[to][from]
      }

      // Cross rate via USD
      if (from !== "USD" && to !== "USD") {
        const fromToUsd = rates[from]?.USD || (rates.USD?.[from] ? 1 / rates.USD[from] : 1)
        const usdToTarget = rates.USD?.[to] || (rates[to]?.USD ? 1 / rates[to].USD : 1)
        return fromToUsd * usdToTarget
      }

      return 1 // Fallback
    },
    [rates],
  )

  const convert = useCallback(
    (amount: number, from: Currency, to: Currency): number => {
      const rate = getExchangeRate(from.code, to.code)
      return Math.round(amount * rate * 100) / 100
    },
    [getExchangeRate],
  )

  const addToHistory = useCallback(
    (amount: number, from: Currency, to: Currency, result: number) => {
      const rate = getExchangeRate(from.code, to.code)
      const conversion: ConversionHistory = {
        id: crypto.randomUUID(),
        from,
        to,
        amount,
        result,
        rate,
        timestamp: new Date().toISOString(),
      }

      const newHistory = [conversion, ...history.slice(0, 19)] // Keep last 20
      setHistory(newHistory)
      localStorage.setItem("basico-currency-history", JSON.stringify(newHistory))
    },
    [history, getExchangeRate],
  )

  const clearHistory = useCallback(() => {
    setHistory([])
    localStorage.removeItem("basico-currency-history")
  }, [])

  return {
    rates,
    history,
    isLoading,
    lastUpdated,
    fetchRates,
    getExchangeRate,
    convert,
    addToHistory,
    clearHistory,
  }
}
