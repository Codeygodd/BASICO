"use client"

import { useState, useCallback } from "react"

export interface SpeedTestResult {
  downloadSpeed: number
  uploadSpeed: number
  ping: number
  jitter: number
  timestamp: string
  ssid?: string
  ip?: string
}

export interface SpeedTestState {
  isRunning: boolean
  progress: number
  currentTest: "ping" | "download" | "upload" | "complete" | null
  result: SpeedTestResult | null
  error: string | null
}

export function useSpeedTest() {
  const [state, setState] = useState<SpeedTestState>({
    isRunning: false,
    progress: 0,
    currentTest: null,
    result: null,
    error: null,
  })

  const [history, setHistory] = useState<SpeedTestResult[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("basico-speed-history")
      return saved ? JSON.parse(saved) : []
    }
    return []
  })

  // Simulate speed test with realistic progression
  const runSpeedTest = useCallback(async () => {
    setState({
      isRunning: true,
      progress: 0,
      currentTest: "ping",
      result: null,
      error: null,
    })

    try {
      // Get network info
      const connection =
        (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection

      // Ping test
      const pingStart = performance.now()
      await fetch("/api/ping", { method: "HEAD" }).catch(() => {})
      const pingEnd = performance.now()
      const ping = Math.round(pingEnd - pingStart)

      setState((prev) => ({ ...prev, progress: 25, currentTest: "download" }))
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Download test simulation
      const downloadSpeeds = []
      for (let i = 0; i < 5; i++) {
        const start = performance.now()
        try {
          // Download a small image to test speed
          const response = await fetch(`/placeholder.svg?height=100&width=100&t=${Date.now()}`, {
            cache: "no-cache",
          })
          await response.blob()
        } catch (error) {
          // Fallback simulation
        }
        const end = performance.now()
        const duration = (end - start) / 1000
        const speed = Math.random() * 50 + 30 // Simulate 30-80 Mbps
        downloadSpeeds.push(speed)

        setState((prev) => ({ ...prev, progress: 25 + (i + 1) * 10 }))
        await new Promise((resolve) => setTimeout(resolve, 200))
      }

      setState((prev) => ({ ...prev, progress: 75, currentTest: "upload" }))
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Upload test simulation (simplified)
      const uploadSpeeds = []
      for (let i = 0; i < 3; i++) {
        const speed = Math.random() * 20 + 10 // Simulate 10-30 Mbps upload
        uploadSpeeds.push(speed)
        setState((prev) => ({ ...prev, progress: 75 + (i + 1) * 8 }))
        await new Promise((resolve) => setTimeout(resolve, 300))
      }

      const downloadSpeed = Math.round((downloadSpeeds.reduce((a, b) => a + b, 0) / downloadSpeeds.length) * 10) / 10
      const uploadSpeed = Math.round((uploadSpeeds.reduce((a, b) => a + b, 0) / uploadSpeeds.length) * 10) / 10
      const jitter = Math.round(Math.random() * 5 + 1)

      const result: SpeedTestResult = {
        downloadSpeed,
        uploadSpeed,
        ping,
        jitter,
        timestamp: new Date().toISOString(),
        ssid: connection?.effectiveType || "Unknown",
        ip: "192.168.1.x", // Simplified for privacy
      }

      setState({
        isRunning: false,
        progress: 100,
        currentTest: "complete",
        result,
        error: null,
      })

      // Save to history
      const newHistory = [result, ...history.slice(0, 9)] // Keep last 10 results
      setHistory(newHistory)
      localStorage.setItem("basico-speed-history", JSON.stringify(newHistory))
    } catch (error) {
      setState({
        isRunning: false,
        progress: 0,
        currentTest: null,
        result: null,
        error: "Failed to run speed test. Please try again.",
      })
    }
  }, [history])

  const clearHistory = useCallback(() => {
    setHistory([])
    localStorage.removeItem("basico-speed-history")
  }, [])

  return {
    ...state,
    history,
    runSpeedTest,
    clearHistory,
  }
}
