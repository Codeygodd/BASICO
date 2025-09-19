"use client"

import { useSpeedTest } from "@/hooks/use-speed-test"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Wifi, Download, Upload, Clock, Zap, History, Trash2 } from "lucide-react"
import { format } from "date-fns"

export function SpeedTest() {
  const { isRunning, progress, currentTest, result, error, history, runSpeedTest, clearHistory } = useSpeedTest()

  const getSpeedColor = (speed: number, type: "download" | "upload") => {
    const threshold = type === "download" ? 25 : 10
    if (speed >= threshold * 2) return "text-chart-2"
    if (speed >= threshold) return "text-chart-3"
    return "text-destructive"
  }

  const getSpeedLabel = (speed: number, type: "download" | "upload") => {
    const threshold = type === "download" ? 25 : 10
    if (speed >= threshold * 2) return "Excellent"
    if (speed >= threshold) return "Good"
    return "Poor"
  }

  return (
    <div className="space-y-6">
      {/* Main Speed Test Card */}
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center space-x-2">
            <Wifi className="h-5 w-5" />
            <span>Internet Speed Test</span>
          </CardTitle>
          <CardDescription>Test your internet connection speed and latency</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Test Button */}
          <div className="text-center">
            <Button onClick={runSpeedTest} disabled={isRunning} size="lg" className="w-full sm:w-auto">
              {isRunning ? (
                <>
                  <Zap className="h-4 w-4 mr-2 animate-pulse" />
                  Testing...
                </>
              ) : (
                <>
                  <Wifi className="h-4 w-4 mr-2" />
                  Start Speed Test
                </>
              )}
            </Button>
          </div>

          {/* Progress Bar */}
          {isRunning && (
            <div className="space-y-2">
              <Progress value={progress} className="w-full" />
              <div className="text-center text-sm text-muted-foreground">
                {currentTest === "ping" && "Testing ping..."}
                {currentTest === "download" && "Testing download speed..."}
                {currentTest === "upload" && "Testing upload speed..."}
                {currentTest === "complete" && "Test complete!"}
              </div>
            </div>
          )}

          {/* Error Display */}
          {error && (
            <div className="text-center text-destructive text-sm bg-destructive/10 p-3 rounded-lg">{error}</div>
          )}

          {/* Results */}
          {result && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-muted rounded-lg">
                <Download className="h-6 w-6 mx-auto mb-2 text-primary" />
                <div className={`text-2xl font-bold ${getSpeedColor(result.downloadSpeed, "download")}`}>
                  {result.downloadSpeed}
                </div>
                <div className="text-xs text-muted-foreground">Mbps Down</div>
                <Badge variant="outline" className="mt-1 text-xs">
                  {getSpeedLabel(result.downloadSpeed, "download")}
                </Badge>
              </div>

              <div className="text-center p-4 bg-muted rounded-lg">
                <Upload className="h-6 w-6 mx-auto mb-2 text-chart-2" />
                <div className={`text-2xl font-bold ${getSpeedColor(result.uploadSpeed, "upload")}`}>
                  {result.uploadSpeed}
                </div>
                <div className="text-xs text-muted-foreground">Mbps Up</div>
                <Badge variant="outline" className="mt-1 text-xs">
                  {getSpeedLabel(result.uploadSpeed, "upload")}
                </Badge>
              </div>

              <div className="text-center p-4 bg-muted rounded-lg">
                <Clock className="h-6 w-6 mx-auto mb-2 text-chart-3" />
                <div className="text-2xl font-bold text-foreground">{result.ping}</div>
                <div className="text-xs text-muted-foreground">ms Ping</div>
                <Badge variant="outline" className="mt-1 text-xs">
                  {result.ping < 50 ? "Excellent" : result.ping < 100 ? "Good" : "Poor"}
                </Badge>
              </div>

              <div className="text-center p-4 bg-muted rounded-lg">
                <Zap className="h-6 w-6 mx-auto mb-2 text-chart-4" />
                <div className="text-2xl font-bold text-foreground">{result.jitter}</div>
                <div className="text-xs text-muted-foreground">ms Jitter</div>
                <Badge variant="outline" className="mt-1 text-xs">
                  {result.jitter < 5 ? "Stable" : "Variable"}
                </Badge>
              </div>
            </div>
          )}

          {/* Network Info */}
          {result && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
              <div className="text-sm">
                <span className="text-muted-foreground">Connection Type:</span>
                <span className="ml-2 font-medium">{result.ssid}</span>
              </div>
              <div className="text-sm">
                <span className="text-muted-foreground">IP Address:</span>
                <span className="ml-2 font-medium">{result.ip}</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Test History */}
      {history.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <History className="h-5 w-5" />
                <CardTitle>Test History</CardTitle>
              </div>
              <Button variant="outline" size="sm" onClick={clearHistory}>
                <Trash2 className="h-4 w-4 mr-2" />
                Clear
              </Button>
            </div>
            <CardDescription>Your recent speed test results</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {history.map((test, index) => (
                <div key={test.timestamp} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="text-sm text-muted-foreground">
                      {format(new Date(test.timestamp), "MMM dd, HH:mm")}
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <span className="flex items-center space-x-1">
                        <Download className="h-3 w-3" />
                        <span>{test.downloadSpeed} Mbps</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Upload className="h-3 w-3" />
                        <span>{test.uploadSpeed} Mbps</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{test.ping}ms</span>
                      </span>
                    </div>
                  </div>
                  {index === 0 && (
                    <Badge variant="secondary" className="text-xs">
                      Latest
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
