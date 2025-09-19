"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { useCurrency, CURRENCIES, type Currency } from "@/hooks/use-currency"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ArrowUpDown, RefreshCw, History, Trash2, TrendingUp } from "lucide-react"
import { format } from "date-fns"

export function CurrencyConverter() {
  const { convert, addToHistory, history, clearHistory, fetchRates, isLoading, lastUpdated } = useCurrency()
  const [amount, setAmount] = useState<string>("100")
  const [fromCurrency, setFromCurrency] = useState<Currency>(CURRENCIES[0]) // USD
  const [toCurrency, setToCurrency] = useState<Currency>(CURRENCIES[1]) // EUR
  const [result, setResult] = useState<number | null>(null)

  const handleAmountChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(e.target.value)
  }, [])

  const handleConvert = () => {
    const numAmount = Number.parseFloat(amount)
    if (isNaN(numAmount) || numAmount <= 0) return

    const convertedAmount = convert(numAmount, fromCurrency, toCurrency)
    setResult(convertedAmount)
    addToHistory(numAmount, fromCurrency, toCurrency, convertedAmount)
  }

  const handleSwapCurrencies = () => {
    setFromCurrency(toCurrency)
    setToCurrency(fromCurrency)
    setResult(null)
  }

  const getCurrencyByCode = (code: string) => CURRENCIES.find((c) => c.code === code) || CURRENCIES[0]

  return (
    <div className="space-y-6">
      {/* Main Converter Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5" />
                <span>Currency Converter</span>
              </CardTitle>
              <CardDescription>Convert between world currencies with real-time rates</CardDescription>
            </div>
            <Button variant="outline" size="sm" onClick={fetchRates} disabled={isLoading}>
              <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Amount Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Amount</label>
            <Input
              type="number"
              value={amount}
              onChange={handleAmountChange}
              placeholder="Enter amount..."
              className="text-lg"
              min="0"
              step="0.01"
            />
          </div>

          {/* Currency Selection */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            {/* From Currency */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">From</label>
              <Select value={fromCurrency.code} onValueChange={(code) => setFromCurrency(getCurrencyByCode(code))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CURRENCIES.map((currency) => (
                    <SelectItem key={currency.code} value={currency.code}>
                      <div className="flex items-center space-x-2">
                        <span>{currency.flag}</span>
                        <span>{currency.code}</span>
                        <span className="text-muted-foreground">- {currency.name}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center">
              <Button
                variant="outline"
                size="icon"
                onClick={handleSwapCurrencies}
                className="rounded-full bg-transparent"
              >
                <ArrowUpDown className="h-4 w-4" />
              </Button>
            </div>

            {/* To Currency */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">To</label>
              <Select value={toCurrency.code} onValueChange={(code) => setToCurrency(getCurrencyByCode(code))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CURRENCIES.map((currency) => (
                    <SelectItem key={currency.code} value={currency.code}>
                      <div className="flex items-center space-x-2">
                        <span>{currency.flag}</span>
                        <span>{currency.code}</span>
                        <span className="text-muted-foreground">- {currency.name}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Convert Button */}
          <Button onClick={handleConvert} className="w-full" size="lg">
            Convert Currency
          </Button>

          {/* Result Display */}
          {result !== null && (
            <div className="text-center p-6 bg-muted rounded-lg">
              <div className="space-y-2">
                <div className="text-lg text-muted-foreground">
                  {fromCurrency.symbol}
                  {amount} {fromCurrency.code}
                </div>
                <div className="text-3xl font-bold text-primary">
                  {toCurrency.symbol}
                  {result.toLocaleString()} {toCurrency.code}
                </div>
                <div className="text-sm text-muted-foreground">
                  1 {fromCurrency.code} = {toCurrency.symbol}
                  {convert(1, fromCurrency, toCurrency)} {toCurrency.code}
                </div>
              </div>
            </div>
          )}

          {/* Last Updated */}
          <div className="text-center text-xs text-muted-foreground">
            Rates last updated: {format(new Date(lastUpdated), "MMM dd, yyyy 'at' HH:mm")}
          </div>
        </CardContent>
      </Card>

      {/* Conversion History */}
      {history.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <History className="h-5 w-5" />
                <CardTitle>Conversion History</CardTitle>
              </div>
              <Button variant="outline" size="sm" onClick={clearHistory}>
                <Trash2 className="h-4 w-4 mr-2" />
                Clear
              </Button>
            </div>
            <CardDescription>Your recent currency conversions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {history.map((conversion) => (
                <div key={conversion.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="text-sm text-muted-foreground">
                      {format(new Date(conversion.timestamp), "MMM dd, HH:mm")}
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">
                        {conversion.from.symbol}
                        {conversion.amount} {conversion.from.code}
                      </span>
                      <ArrowUpDown className="h-3 w-3 text-muted-foreground" />
                      <span className="font-medium text-primary">
                        {conversion.to.symbol}
                        {conversion.result.toLocaleString()} {conversion.to.code}
                      </span>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    Rate: {conversion.rate.toFixed(4)}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Popular Currency Pairs */}
      <Card>
        <CardHeader>
          <CardTitle>Popular Currency Pairs</CardTitle>
          <CardDescription>Quick access to commonly used conversions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { from: "USD", to: "EUR" },
              { from: "USD", to: "GBP" },
              { from: "EUR", to: "GBP" },
              { from: "USD", to: "JPY" },
              { from: "USD", to: "CAD" },
              { from: "EUR", to: "USD" },
            ].map((pair) => {
              const fromCurr = getCurrencyByCode(pair.from)
              const toCurr = getCurrencyByCode(pair.to)
              const rate = convert(1, fromCurr, toCurr)

              return (
                <div
                  key={`${pair.from}-${pair.to}`}
                  className="p-3 bg-muted rounded-lg cursor-pointer hover:bg-muted/80 transition-colors"
                  onClick={() => {
                    setFromCurrency(fromCurr)
                    setToCurrency(toCurr)
                    setResult(null)
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span>{fromCurr.flag}</span>
                      <span className="font-medium">
                        {pair.from}/{pair.to}
                      </span>
                    </div>
                    <div className="text-sm font-medium text-primary">{rate.toFixed(4)}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
