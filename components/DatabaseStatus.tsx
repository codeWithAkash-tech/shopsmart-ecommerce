"use client"

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Database, CheckCircle, XCircle, RefreshCw } from 'lucide-react'

interface DatabaseStats {
  success: boolean
  message?: string
  database?: string
  collections?: Record<string, number>
  error?: string
  details?: string
}

export default function DatabaseStatus() {
  const [stats, setStats] = useState<DatabaseStats | null>(null)
  const [loading, setLoading] = useState(false)

  const checkDatabase = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/test-db')
      const data = await response.json()
      setStats(data)
    } catch (error) {
      setStats({
        success: false,
        error: 'Failed to connect to database',
        details: error instanceof Error ? error.message : 'Unknown error'
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    checkDatabase()
  }, [])

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Database className="h-5 w-5" />
          Database Status
        </CardTitle>
        <CardDescription>
          Check your MongoDB connection and data
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {loading ? (
              <RefreshCw className="h-4 w-4 animate-spin" />
            ) : stats?.success ? (
              <CheckCircle className="h-4 w-4 text-green-500" />
            ) : (
              <XCircle className="h-4 w-4 text-red-500" />
            )}
            <span className="font-medium">
              {loading ? 'Checking...' : stats?.success ? 'Connected' : 'Disconnected'}
            </span>
          </div>
          <Button onClick={checkDatabase} disabled={loading} size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>

        {stats?.success && stats.collections && (
          <div className="space-y-2">
            <h4 className="font-medium">Collections:</h4>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(stats.collections).map(([name, count]) => (
                <div key={name} className="flex items-center justify-between p-2 bg-muted rounded">
                  <span className="text-sm">{name}</span>
                  <Badge variant="outline">{count}</Badge>
                </div>
              ))}
            </div>
          </div>
        )}

        {stats?.error && (
          <div className="p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded">
            <p className="text-sm text-red-600 dark:text-red-400 font-medium">
              {stats.error}
            </p>
            {stats.details && (
              <p className="text-xs text-red-500 dark:text-red-400 mt-1">
                {stats.details}
              </p>
            )}
          </div>
        )}

        {stats?.success && (
          <div className="p-3 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded">
            <p className="text-sm text-green-600 dark:text-green-400">
              ✅ Database connection successful!
            </p>
            <p className="text-xs text-green-500 dark:text-green-400 mt-1">
              Connected to database: {stats.database}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
