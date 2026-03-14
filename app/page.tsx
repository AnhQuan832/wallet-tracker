"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  CalendarIcon,
  Plus,
  Trash2,
  TrendingDown,
  TrendingUp,
  Wallet,
  Loader2,
  AlertCircle,
  Clock,
  Zap,
} from "lucide-react"
import { format, startOfDay, endOfDay, isWithinInterval } from "date-fns"
import { supabase } from "@/lib/supabase"
import { useToast } from "@/hooks/use-toast"
import { DatabaseStatus } from "@/components/database-status"
import { TimePicker } from "@/components/time-picker"
import Link from "next/link"

interface Expense {
  id: string
  amount: number
  category: string
  description: string
  date: Date
  expense_datetime?: Date | null
  created_at?: string
  updated_at?: string
}

const categories = [
  { value: "food", label: "Food & Dining", color: "bg-red-500" },
  { value: "transport", label: "Transportation", color: "bg-blue-500" },
  { value: "shopping", label: "Shopping", color: "bg-green-500" },
  { value: "bills", label: "Bills & Utilities", color: "bg-yellow-500" },
  { value: "entertainment", label: "Entertainment", color: "bg-purple-500" },
  { value: "health", label: "Healthcare", color: "bg-pink-500" },
  { value: "education", label: "Education", color: "bg-indigo-500" },
  { value: "other", label: "Other", color: "bg-gray-500" },
]

export default function WalletTracker() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState("")
  const [description, setDescription] = useState("")
  const [date, setDate] = useState<Date>(new Date())
  const [time, setTime] = useState<Date>(new Date())
  const [filterCategory, setFilterCategory] = useState("all")
  const [filterMonth, setFilterMonth] = useState("all")
  const [filterDay, setFilterDay] = useState<Date | null>(null)
  const [loading, setLoading] = useState(true)
  const [adding, setAdding] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hasDateTimeColumn, setHasDateTimeColumn] = useState(false)

  const { toast } = useToast()

  // Check if the expense_datetime column exists
  const checkDateTimeColumn = async () => {
    try {
      // Try to select the expense_datetime column
      const { error } = await supabase.from("expenses").select("expense_datetime").limit(1)

      if (error && error.message.includes("expense_datetime")) {
        setHasDateTimeColumn(false)
      } else {
        setHasDateTimeColumn(true)
      }
    } catch (error) {
      setHasDateTimeColumn(false)
    }
  }

  // Load expenses from Supabase on component mount
  useEffect(() => {
    loadExpenses()
  }, [])

  const loadExpenses = async () => {
    try {
      setLoading(true)
      setError(null)

      // First check if the table exists and what columns are available
      await checkDateTimeColumn()

      // Build the select query based on available columns
      const selectColumns = hasDateTimeColumn
        ? "id, amount, category, description, date, expense_datetime, created_at, updated_at"
        : "id, amount, category, description, date, created_at, updated_at"

      const query = supabase.from("expenses").select(selectColumns)

      // Order by expense_datetime if available, otherwise by created_at
      if (hasDateTimeColumn) {
        query.order("expense_datetime", { ascending: false, nullsLast: true })
      } else {
        query.order("created_at", { ascending: false })
      }

      const { data, error } = await query

      if (error) {
        if (error.message.includes('relation "public.expenses" does not exist')) {
          setError("Database table not found. Please run the setup script first.")
          setExpenses([])
          return
        }
        if (error.message.includes("expense_datetime")) {
          setError("Database needs to be updated. Please run the datetime migration script.")
          setExpenses([])
          return
        }
        throw error
      }

      const formattedExpenses = data.map((expense: any) => ({
        ...expense,
        date: new Date(expense.date),
        expense_datetime: expense.expense_datetime ? new Date(expense.expense_datetime) : null,
        amount: Number(expense.amount),
      }))

      setExpenses(formattedExpenses)
    } catch (error: any) {
      console.error("Error loading expenses:", error)
      setError("Failed to load expenses. Please try again.")
      toast({
        title: "Error",
        description: "Failed to load expenses from database.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const addExpense = async () => {
    if (!amount || !category || !description) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields.",
        variant: "destructive",
      })
      return
    }

    try {
      setAdding(true)

      const baseExpense = {
        amount: Number.parseFloat(amount),
        category,
        description,
        date: format(date, "yyyy-MM-dd"),
      }

      // Add datetime if the column exists
      let newExpense = baseExpense
      if (hasDateTimeColumn) {
        const expenseDateTime = new Date(date)
        expenseDateTime.setHours(time.getHours())
        expenseDateTime.setMinutes(time.getMinutes())
        expenseDateTime.setSeconds(0)
        expenseDateTime.setMilliseconds(0)

        newExpense = {
          ...baseExpense,
          expense_datetime: expenseDateTime.toISOString(),
        }
      }

      const { data, error } = await supabase.from("expenses").insert([newExpense]).select().single()

      if (error) throw error

      const formattedExpense = {
        ...data,
        date: new Date(data.date),
        expense_datetime: data.expense_datetime ? new Date(data.expense_datetime) : null,
        amount: Number(data.amount),
      }

      setExpenses([formattedExpense, ...expenses])
      setAmount("")
      setCategory("")
      setDescription("")
      setDate(new Date())
      setTime(new Date())

      toast({
        title: "Success",
        description: "Expense added successfully!",
      })
    } catch (error: any) {
      console.error("Error adding expense:", error)
      toast({
        title: "Error",
        description: "Failed to add expense. Please try again.",
        variant: "destructive",
      })
    } finally {
      setAdding(false)
    }
  }

  const deleteExpense = async (id: string) => {
    try {
      const { error } = await supabase.from("expenses").delete().eq("id", id)

      if (error) throw error

      setExpenses(expenses.filter((exp) => exp.id !== id))

      toast({
        title: "Success",
        description: "Expense deleted successfully!",
      })
    } catch (error: any) {
      console.error("Error deleting expense:", error)
      toast({
        title: "Error",
        description: "Failed to delete expense. Please try again.",
        variant: "destructive",
      })
    }
  }

  const filteredExpenses = expenses.filter((expense) => {
    const categoryMatch = filterCategory === "all" || expense.category === filterCategory
    const monthMatch = filterMonth === "all" || format(expense.date, "yyyy-MM") === filterMonth

    // Day filter - check if expense falls within the selected day
    let dayMatch = true
    if (filterDay) {
      const expenseDate = expense.expense_datetime || expense.date
      dayMatch = isWithinInterval(expenseDate, {
        start: startOfDay(filterDay),
        end: endOfDay(filterDay),
      })
    }

    return categoryMatch && monthMatch && dayMatch
  })

  const totalSpent = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0)

  const categoryTotals = categories
    .map((cat) => ({
      ...cat,
      total: filteredExpenses.filter((exp) => exp.category === cat.value).reduce((sum, exp) => sum + exp.amount, 0),
    }))
    .filter((cat) => cat.total > 0)

  const monthlyTotals = expenses.reduce(
    (acc, expense) => {
      const month = format(expense.date, "yyyy-MM")
      acc[month] = (acc[month] || 0) + expense.amount
      return acc
    },
    {} as Record<string, number>,
  )

  // Daily totals for the selected month or all time
  const dailyTotals = expenses.reduce(
    (acc, expense) => {
      const day = format(expense.date, "yyyy-MM-dd")
      acc[day] = (acc[day] || 0) + expense.amount
      return acc
    },
    {} as Record<string, number>,
  )

  const availableMonths = Object.keys(monthlyTotals).sort().reverse()
  const availableDays = Object.keys(dailyTotals).sort().reverse()

  const getCategoryInfo = (categoryValue: string) => {
    return categories.find((cat) => cat.value === categoryValue) || categories[categories.length - 1]
  }

  const formatExpenseTime = (expense: Expense) => {
    const displayDate = expense.expense_datetime || expense.date
    return {
      date: format(displayDate, "MMM dd, yyyy"),
      time: expense.expense_datetime ? format(expense.expense_datetime, "h:mm a") : null,
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin mx-auto text-blue-600" />
          <p className="text-gray-600">Loading your expenses...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-4">
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center gap-2">
              <Wallet className="h-8 w-8 text-blue-600" />
              <h1 className="text-3xl font-bold text-gray-900">Expense Tracker</h1>
            </div>
            <p className="text-gray-600">Track your spending and manage your finances</p>
          </div>
          <div className="flex justify-center">
            <Link href="/integrations">
              <Button variant="outline" className="bg-transparent">
                <Zap className="mr-2 h-4 w-4" />
                Integrations
              </Button>
            </Link>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              {error}
              {error.includes("Database table not found") ? (
                <div className="mt-2">
                  <p className="text-sm">To set up the database:</p>
                  <ol className="text-sm list-decimal list-inside mt-1 space-y-1">
                    <li>Go to your Supabase dashboard</li>
                    <li>Navigate to the SQL Editor</li>
                    <li>Run the SQL script from the scripts folder</li>
                    <li>Refresh this page</li>
                  </ol>
                </div>
              ) : error.includes("datetime migration") ? (
                <div className="mt-2">
                  <p className="text-sm">To add time tracking features:</p>
                  <ol className="text-sm list-decimal list-inside mt-1 space-y-1">
                    <li>Go to your Supabase dashboard</li>
                    <li>Navigate to the SQL Editor</li>
                    <li>Run the datetime migration script</li>
                    <li>Refresh this page</li>
                  </ol>
                </div>
              ) : (
                <Button variant="outline" size="sm" className="ml-2 bg-transparent" onClick={loadExpenses}>
                  Retry
                </Button>
              )}
            </AlertDescription>
          </Alert>
        )}
        {error && (error.includes("Database table not found") || error.includes("datetime migration")) && (
          <DatabaseStatus />
        )}

        {/* Feature Notice */}
        {!hasDateTimeColumn && !error && (
          <Alert>
            <Clock className="h-4 w-4" />
            <AlertDescription>
              <strong>Time tracking available!</strong> Run the datetime migration script to enable precise time
              tracking for your expenses.
            </AlertDescription>
          </Alert>
        )}

        <Tabs defaultValue="dashboard" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="add-expense">Add Expense</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
                  <TrendingDown className="h-4 w-4 text-red-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${totalSpent.toFixed(2)}</div>
                  <p className="text-xs text-muted-foreground">{filteredExpenses.length} transactions</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">This Month</CardTitle>
                  <TrendingUp className="h-4 w-4 text-green-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    ${(monthlyTotals[format(new Date(), "yyyy-MM")] || 0).toFixed(2)}
                  </div>
                  <p className="text-xs text-muted-foreground">Current month spending</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Today</CardTitle>
                  <Clock className="h-4 w-4 text-blue-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    ${(dailyTotals[format(new Date(), "yyyy-MM-dd")] || 0).toFixed(2)}
                  </div>
                  <p className="text-xs text-muted-foreground">Today's spending</p>
                </CardContent>
              </Card>
            </div>

            {/* Filters */}
            <Card>
              <CardHeader>
                <CardTitle>Filters</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="filter-category">Category</Label>
                  <Select value={filterCategory} onValueChange={setFilterCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="All categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {categories.map((cat) => (
                        <SelectItem key={cat.value} value={cat.value}>
                          {cat.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="filter-month">Month</Label>
                  <Select value={filterMonth} onValueChange={setFilterMonth}>
                    <SelectTrigger>
                      <SelectValue placeholder="All months" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Months</SelectItem>
                      {availableMonths.map((month) => (
                        <SelectItem key={month} value={month}>
                          {format(new Date(month + "-01"), "MMMM yyyy")}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Specific Day</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {filterDay ? format(filterDay, "PPP") : "All days"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={filterDay || undefined}
                        onSelect={(date) => setFilterDay(date || null)}
                        initialFocus
                      />
                      {filterDay && (
                        <div className="p-3 border-t">
                          <Button variant="outline" size="sm" onClick={() => setFilterDay(null)} className="w-full">
                            Clear Filter
                          </Button>
                        </div>
                      )}
                    </PopoverContent>
                  </Popover>
                </div>
              </CardContent>
            </Card>

            {/* Recent Transactions */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>
                  {filteredExpenses.length} transactions found
                  {filterDay && ` for ${format(filterDay, "MMMM dd, yyyy")}`}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {filteredExpenses.length === 0 ? (
                    <p className="text-center text-gray-500 py-8">No transactions found</p>
                  ) : (
                    filteredExpenses.slice(0, 15).map((expense) => {
                      const categoryInfo = getCategoryInfo(expense.category)
                      const timeInfo = formatExpenseTime(expense)
                      return (
                        <div key={expense.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`w-3 h-3 rounded-full ${categoryInfo.color}`} />
                            <div>
                              <p className="font-medium">{expense.description}</p>
                              <div className="text-sm text-gray-500 space-y-1">
                                <div>{categoryInfo.label}</div>
                                <div className="flex items-center gap-2">
                                  <span>{timeInfo.date}</span>
                                  {timeInfo.time && (
                                    <>
                                      <span>•</span>
                                      <span className="flex items-center gap-1">
                                        <Clock className="h-3 w-3" />
                                        {timeInfo.time}
                                      </span>
                                    </>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-red-600">-${expense.amount.toFixed(2)}</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => deleteExpense(expense.id)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      )
                    })
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Add Expense Tab */}
          <TabsContent value="add-expense">
            <Card>
              <CardHeader>
                <CardTitle>Add New Expense</CardTitle>
                <CardDescription>
                  Record a new expense transaction
                  {hasDateTimeColumn && " with precise timing"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="amount">Amount ($)</Label>
                    <Input
                      id="amount"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      disabled={adding}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select value={category} onValueChange={setCategory} disabled={adding}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((cat) => (
                          <SelectItem key={cat.value} value={cat.value}>
                            {cat.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="What did you spend money on?"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    disabled={adding}
                  />
                </div>
                <div className={`grid grid-cols-1 ${hasDateTimeColumn ? "md:grid-cols-2" : ""} gap-4`}>
                  <div className="space-y-2">
                    <Label>Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start text-left font-normal bg-transparent"
                          disabled={adding}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {format(date, "PPP")}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={(date) => date && setDate(date)}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  {hasDateTimeColumn && (
                    <div className="space-y-2">
                      <Label>Time</Label>
                      <TimePicker time={time} onTimeChange={setTime} disabled={adding} />
                    </div>
                  )}
                </div>
                <Button
                  onClick={addExpense}
                  className="w-full"
                  disabled={!amount || !category || !description || adding}
                >
                  {adding ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Adding...
                    </>
                  ) : (
                    <>
                      <Plus className="mr-2 h-4 w-4" />
                      Add Expense
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            {/* Category Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>Spending by Category</CardTitle>
                <CardDescription>Your expense breakdown by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {categoryTotals.map((cat) => {
                    const percentage = totalSpent > 0 ? (cat.total / totalSpent) * 100 : 0
                    return (
                      <div key={cat.value} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${cat.color}`} />
                            <span className="font-medium">{cat.label}</span>
                          </div>
                          <div className="text-right">
                            <div className="font-bold">${cat.total.toFixed(2)}</div>
                            <div className="text-sm text-gray-500">{percentage.toFixed(1)}%</div>
                          </div>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className={`h-2 rounded-full ${cat.color}`} style={{ width: `${percentage}%` }} />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Monthly Spending */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Spending</CardTitle>
                <CardDescription>Your spending trends over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {availableMonths.slice(0, 6).map((month) => {
                    const total = monthlyTotals[month]
                    const maxTotal = Math.max(...Object.values(monthlyTotals))
                    const percentage = maxTotal > 0 ? (total / maxTotal) * 100 : 0
                    return (
                      <div key={month} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">{format(new Date(month + "-01"), "MMMM yyyy")}</span>
                          <span className="font-bold">${total.toFixed(2)}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${percentage}%` }} />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Daily Spending (Recent Days) */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Daily Spending</CardTitle>
                <CardDescription>Your daily spending patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {availableDays.slice(0, 10).map((day) => {
                    const total = dailyTotals[day]
                    const maxTotal = Math.max(...Object.values(dailyTotals))
                    const percentage = maxTotal > 0 ? (total / maxTotal) * 100 : 0
                    return (
                      <div key={day} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">{format(new Date(day), "EEEE, MMM dd, yyyy")}</span>
                          <span className="font-bold">${total.toFixed(2)}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-green-500 h-2 rounded-full" style={{ width: `${percentage}%` }} />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
