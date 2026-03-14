"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle, XCircle, Loader2, Database } from "lucide-react"
import { supabase } from "@/lib/supabase"

export function DatabaseStatus() {
  const [checking, setChecking] = useState(false)
  const [status, setStatus] = useState<"unknown" | "connected" | "error">("unknown")
  const [message, setMessage] = useState("")

  const checkDatabase = async () => {
    setChecking(true)
    try {
      // Try to query the expenses table
      const { data, error } = await supabase.from("expenses").select("count", { count: "exact" }).limit(1)

      if (error) {
        if (error.message.includes('relation "public.expenses" does not exist')) {
          setStatus("error")
          setMessage("Expenses table not found. Please run the setup script.")
        } else {
          setStatus("error")
          setMessage(`Database error: ${error.message}`)
        }
      } else {
        setStatus("connected")
        setMessage(`Database connected successfully! Found ${data.length > 0 ? data[0].count || 0 : 0} expenses.`)
      }
    } catch (error: any) {
      setStatus("error")
      setMessage(`Connection failed: ${error.message}`)
    } finally {
      setChecking(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Database className="h-5 w-5" />
          Database Status
        </CardTitle>
        <CardDescription>Check your Supabase database connection</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button onClick={checkDatabase} disabled={checking} className="w-full">
          {checking ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Checking...
            </>
          ) : (
            "Check Database Connection"
          )}
        </Button>

        {status !== "unknown" && (
          <Alert variant={status === "connected" ? "default" : "destructive"}>
            {status === "connected" ? (
              <CheckCircle className="h-4 w-4 text-green-600" />
            ) : (
              <XCircle className="h-4 w-4" />
            )}
            <AlertDescription>{message}</AlertDescription>
          </Alert>
        )}

        {status === "error" && (
          <div className="text-sm text-gray-600 space-y-2">
            <p className="font-medium">To fix this issue:</p>
            <ol className="list-decimal list-inside space-y-1">
              <li>Go to your Supabase project dashboard</li>
              <li>Navigate to the SQL Editor</li>
              <li>Copy and run the setup script from the scripts folder</li>
              <li>Click "Check Database Connection" again</li>
            </ol>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
