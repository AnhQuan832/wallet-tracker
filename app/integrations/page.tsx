"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MessageSquare, Webhook, Zap, CheckCircle, Copy, ExternalLink } from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

export default function IntegrationsPage() {
  const [copiedSection, setCopiedSection] = useState<string | null>(null)
  const { toast } = useToast()

  const copyToClipboard = (text: string, section: string) => {
    navigator.clipboard.writeText(text)
    setCopiedSection(section)
    toast({
      title: "Copied!",
      description: "Text copied to clipboard",
    })
    setTimeout(() => setCopiedSection(null), 2000)
  }

  const webhookUrl = `${typeof window !== "undefined" ? window.location.origin : "https://your-domain.com"}/api/expenses/webhook`

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">Integrations</h1>
          <p className="text-gray-600">Connect your expense tracker with Facebook Messenger and other platforms</p>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="messenger">Messenger Bot</TabsTrigger>
            <TabsTrigger value="n8n">n8n Workflow</TabsTrigger>
            <TabsTrigger value="api">API Docs</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Available Integrations</CardTitle>
                <CardDescription>Automate your expense tracking with these integrations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg space-y-2">
                    <MessageSquare className="h-8 w-8 text-blue-600" />
                    <h3 className="font-semibold">Facebook Messenger</h3>
                    <p className="text-sm text-gray-600">Chat with a bot to track expenses on the go</p>
                    <Badge variant="secondary">AI-Powered</Badge>
                  </div>

                  <div className="p-4 border rounded-lg space-y-2">
                    <Zap className="h-8 w-8 text-yellow-600" />
                    <h3 className="font-semibold">n8n Automation</h3>
                    <p className="text-sm text-gray-600">Automate workflows and data processing</p>
                    <Badge variant="secondary">No-Code</Badge>
                  </div>

                  <div className="p-4 border rounded-lg space-y-2">
                    <Webhook className="h-8 w-8 text-green-600" />
                    <h3 className="font-semibold">Webhook API</h3>
                    <p className="text-sm text-gray-600">Direct API access for custom integrations</p>
                    <Badge variant="secondary">Developer</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Start Guide</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-sm font-medium text-blue-600">
                      1
                    </div>
                    <div>
                      <h4 className="font-medium">Set up Facebook App</h4>
                      <p className="text-sm text-gray-600">Create a Facebook App and get your page access token</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-sm font-medium text-blue-600">
                      2
                    </div>
                    <div>
                      <h4 className="font-medium">Configure n8n Workflow</h4>
                      <p className="text-sm text-gray-600">Import our pre-built workflow template into n8n</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-sm font-medium text-blue-600">
                      3
                    </div>
                    <div>
                      <h4 className="font-medium">Connect to Your App</h4>
                      <p className="text-sm text-gray-600">Configure the webhook URL and authentication token</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-sm font-medium text-blue-600">
                      4
                    </div>
                    <div>
                      <h4 className="font-medium">Start Tracking</h4>
                      <p className="text-sm text-gray-600">Send messages to your bot and watch expenses appear!</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Messenger Bot Tab */}
          <TabsContent value="messenger" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Facebook Messenger Bot Setup</CardTitle>
                <CardDescription>Create a conversational interface for expense tracking</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Alert>
                  <MessageSquare className="h-4 w-4" />
                  <AlertDescription>
                    Users can message your bot with expenses like "I spent $15 on lunch" and it will automatically be
                    added to their expense tracker.
                  </AlertDescription>
                </Alert>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Example Messages</h3>
                    <div className="space-y-2 bg-gray-100 p-4 rounded-lg">
                      <div className="text-sm">
                        <strong>User:</strong> "I spent $12.50 on coffee"
                      </div>
                      <div className="text-sm">
                        <strong>Bot:</strong> "✅ Added expense: $12.50 for coffee (Food & Dining)"
                      </div>
                      <hr className="my-2" />
                      <div className="text-sm">
                        <strong>User:</strong> "Uber ride was $25"
                      </div>
                      <div className="text-sm">
                        <strong>Bot:</strong> "✅ Added expense: $25.00 for Uber ride (Transportation)"
                      </div>
                      <hr className="my-2" />
                      <div className="text-sm">
                        <strong>User:</strong> "Bought new shoes for $89.99"
                      </div>
                      <div className="text-sm">
                        <strong>Bot:</strong> "✅ Added expense: $89.99 for new shoes (Shopping)"
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Supported Phrases</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      <div className="text-sm bg-gray-50 p-2 rounded">• "I spent $X on Y"</div>
                      <div className="text-sm bg-gray-50 p-2 rounded">• "Paid $X for Y"</div>
                      <div className="text-sm bg-gray-50 p-2 rounded">• "Y cost $X"</div>
                      <div className="text-sm bg-gray-50 p-2 rounded">• "Bought Y for $X"</div>
                      <div className="text-sm bg-gray-50 p-2 rounded">• "$X for Y"</div>
                      <div className="text-sm bg-gray-50 p-2 rounded">• "Y was $X"</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Auto-Categorization</h3>
                    <p className="text-sm text-gray-600 mb-2">
                      The bot automatically categorizes expenses based on keywords:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                      <div>
                        <strong>Food:</strong> lunch, dinner, coffee, restaurant, food
                      </div>
                      <div>
                        <strong>Transport:</strong> uber, taxi, gas, parking, bus
                      </div>
                      <div>
                        <strong>Shopping:</strong> bought, shoes, clothes, amazon
                      </div>
                      <div>
                        <strong>Bills:</strong> electricity, water, internet, rent
                      </div>
                      <div>
                        <strong>Entertainment:</strong> movie, concert, game, netflix
                      </div>
                      <div>
                        <strong>Health:</strong> doctor, medicine, pharmacy, gym
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* n8n Workflow Tab */}
          <TabsContent value="n8n" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>n8n Workflow Configuration</CardTitle>
                <CardDescription>Step-by-step guide to set up your automation</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <Alert>
                  <Zap className="h-4 w-4" />
                  <AlertDescription>
                    n8n is a free, open-source workflow automation tool. You can self-host it or use their cloud
                    version.
                  </AlertDescription>
                </Alert>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      Step 1: Install n8n
                    </h3>
                    <div className="ml-7 space-y-2">
                      <p className="text-sm text-gray-600">Choose one of these options:</p>
                      <div className="bg-gray-900 text-gray-100 p-3 rounded-lg space-y-2">
                        <div className="text-sm">
                          <div className="text-gray-400 mb-1"># Option 1: Docker (Recommended)</div>
                          <code>docker run -it --rm --name n8n -p 5678:5678 n8nio/n8n</code>
                        </div>
                        <div className="text-sm">
                          <div className="text-gray-400 mb-1"># Option 2: npm</div>
                          <code>npm install n8n -g</code>
                          <br />
                          <code>n8n start</code>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open("https://n8n.io", "_blank")}
                        className="mt-2"
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Visit n8n.io
                      </Button>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      Step 2: Create Facebook App
                    </h3>
                    <div className="ml-7 space-y-2">
                      <ol className="list-decimal list-inside space-y-2 text-sm text-gray-600">
                        <li>Go to Facebook Developers Console</li>
                        <li>Create a new app (Business type)</li>
                        <li>Add Messenger product to your app</li>
                        <li>Generate a Page Access Token</li>
                        <li>Set up webhook subscription</li>
                      </ol>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open("https://developers.facebook.com", "_blank")}
                        className="mt-2"
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Facebook Developers
                      </Button>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      Step 3: n8n Workflow Structure
                    </h3>
                    <div className="ml-7 space-y-2">
                      <p className="text-sm text-gray-600">Your workflow should have these nodes:</p>
                      <div className="space-y-3 mt-2">
                        <div className="border-l-4 border-blue-500 pl-3">
                          <div className="font-medium text-sm">1. Webhook (Trigger)</div>
                          <div className="text-xs text-gray-600">Receives messages from Facebook Messenger</div>
                        </div>
                        <div className="border-l-4 border-purple-500 pl-3">
                          <div className="font-medium text-sm">2. OpenAI / LLM Node</div>
                          <div className="text-xs text-gray-600">
                            Extracts amount, description, and category from message
                          </div>
                        </div>
                        <div className="border-l-4 border-yellow-500 pl-3">
                          <div className="font-medium text-sm">3. Function Node</div>
                          <div className="text-xs text-gray-600">Processes and formats the extracted data</div>
                        </div>
                        <div className="border-l-4 border-green-500 pl-3">
                          <div className="font-medium text-sm">4. HTTP Request</div>
                          <div className="text-xs text-gray-600">Sends expense data to your webhook</div>
                        </div>
                        <div className="border-l-4 border-red-500 pl-3">
                          <div className="font-medium text-sm">5. Messenger Reply</div>
                          <div className="text-xs text-gray-600">Sends confirmation back to user</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      Step 4: OpenAI Prompt
                    </h3>
                    <div className="ml-7 space-y-2">
                      <p className="text-sm text-gray-600">Use this prompt in your OpenAI node:</p>
                      <div className="bg-gray-900 text-gray-100 p-3 rounded-lg text-sm relative">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="absolute top-2 right-2 bg-transparent text-gray-400 hover:text-white"
                          onClick={() =>
                            copyToClipboard(
                              `Extract expense information from this message: "{{$json.message}}"

Return ONLY valid JSON in this exact format:
{
  "amount": number,
  "description": "string",
  "category": "food|transport|shopping|bills|entertainment|health|education|other"
}

Categories guide:
- food: meals, coffee, groceries, restaurants
- transport: uber, taxi, gas, parking, public transit
- shopping: clothes, electronics, personal items
- bills: utilities, rent, subscriptions
- entertainment: movies, games, concerts
- health: doctor, medicine, gym
- education: courses, books, supplies
- other: anything else

If you cannot extract the information, return: {"error": "Could not parse expense"}`,
                              "openai-prompt",
                            )
                          }
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                        <pre className="whitespace-pre-wrap pr-12">
                          {`Extract expense information from this message: "{{$json.message}}"

Return ONLY valid JSON in this exact format:
{
  "amount": number,
  "description": "string",
  "category": "food|transport|shopping|bills|entertainment|health|education|other"
}

Categories guide:
- food: meals, coffee, groceries, restaurants
- transport: uber, taxi, gas, parking, public transit
- shopping: clothes, electronics, personal items
- bills: utilities, rent, subscriptions
- entertainment: movies, games, concerts
- health: doctor, medicine, gym
- education: courses, books, supplies
- other: anything else

If you cannot extract the information, return: {"error": "Could not parse expense"}`}
                        </pre>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      Step 5: HTTP Request Configuration
                    </h3>
                    <div className="ml-7 space-y-2">
                      <p className="text-sm text-gray-600">Configure your HTTP Request node:</p>
                      <div className="space-y-2">
                        <div className="bg-gray-50 p-3 rounded">
                          <div className="text-sm font-medium mb-1">URL:</div>
                          <div className="flex items-center gap-2">
                            <code className="text-xs bg-white px-2 py-1 rounded flex-1">{webhookUrl}</code>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => copyToClipboard(webhookUrl, "webhook-url")}
                            >
                              {copiedSection === "webhook-url" ? (
                                <CheckCircle className="h-4 w-4 text-green-600" />
                              ) : (
                                <Copy className="h-4 w-4" />
                              )}
                            </Button>
                          </div>
                        </div>
                        <div className="bg-gray-50 p-3 rounded">
                          <div className="text-sm font-medium mb-1">Method:</div>
                          <code className="text-xs">POST</code>
                        </div>
                        <div className="bg-gray-50 p-3 rounded">
                          <div className="text-sm font-medium mb-1">Body (JSON):</div>
                          <pre className="text-xs bg-white p-2 rounded overflow-x-auto">
                            {`{
  "amount": "{{$json.amount}}",
  "category": "{{$json.category}}",
  "description": "{{$json.description}}",
  "webhook_token": "your-secret-token-here"
}`}
                          </pre>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Complete Workflow JSON</CardTitle>
                <CardDescription>Import this workflow directly into n8n</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-900 text-gray-100 p-4 rounded-lg relative max-h-96 overflow-y-auto">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute top-2 right-2 bg-transparent text-gray-400 hover:text-white z-10"
                    onClick={() =>
                      copyToClipboard(
                        JSON.stringify(
                          {
                            name: "Expense Tracker - Facebook Messenger Bot",
                            nodes: [
                              {
                                name: "Facebook Messenger Webhook",
                                type: "n8n-nodes-base.webhook",
                                position: [250, 300],
                              },
                              {
                                name: "OpenAI - Extract Expense",
                                type: "n8n-nodes-base.openAi",
                                position: [450, 300],
                              },
                              {
                                name: "Send to Expense Tracker",
                                type: "n8n-nodes-base.httpRequest",
                                position: [650, 300],
                              },
                              {
                                name: "Reply to User",
                                type: "n8n-nodes-base.messenger",
                                position: [850, 300],
                              },
                            ],
                          },
                          null,
                          2,
                        ),
                        "workflow-json",
                      )
                    }
                  >
                    {copiedSection === "workflow-json" ? (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                  <pre className="text-xs whitespace-pre-wrap">
                    {JSON.stringify(
                      {
                        name: "Expense Tracker - Facebook Messenger Bot",
                        nodes: [
                          {
                            name: "Facebook Messenger Webhook",
                            type: "n8n-nodes-base.webhook",
                            typeVersion: 1,
                            position: [250, 300],
                            webhookId: "facebook-messenger",
                          },
                          {
                            name: "OpenAI - Extract Expense",
                            type: "n8n-nodes-base.openAi",
                            typeVersion: 1,
                            position: [450, 300],
                            parameters: {
                              prompt:
                                'Extract expense from: "={{$json.message}}" Return JSON: {"amount": X, "description": "Y", "category": "Z"}',
                            },
                          },
                          {
                            name: "Send to Expense Tracker",
                            type: "n8n-nodes-base.httpRequest",
                            typeVersion: 1,
                            position: [650, 300],
                            parameters: {
                              method: "POST",
                              url: webhookUrl,
                              jsonParameters: true,
                            },
                          },
                          {
                            name: "Reply to User",
                            type: "n8n-nodes-base.messenger",
                            typeVersion: 1,
                            position: [850, 300],
                          },
                        ],
                        connections: {},
                      },
                      null,
                      2,
                    )}
                  </pre>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Copy this JSON and import it in n8n via: Workflows → Import from File/URL
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* API Docs Tab */}
          <TabsContent value="api" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Webhook API Documentation</CardTitle>
                <CardDescription>Direct API access for custom integrations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-2">Endpoint</h3>
                  <div className="flex items-center gap-2 bg-gray-50 p-3 rounded">
                    <Badge>POST</Badge>
                    <code className="text-sm flex-1">{webhookUrl}</code>
                    <Button variant="ghost" size="sm" onClick={() => copyToClipboard(webhookUrl, "api-endpoint")}>
                      {copiedSection === "api-endpoint" ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Authentication</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    Include your webhook token in the request body. Set this token as an environment variable:
                  </p>
                  <div className="bg-gray-900 text-gray-100 p-3 rounded">
                    <code className="text-sm">WEBHOOK_SECRET_TOKEN=your-secret-token-here</code>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Request Body</h3>
                  <div className="bg-gray-900 text-gray-100 p-4 rounded-lg">
                    <pre className="text-sm">
                      {`{
  "amount": 25.50,              // Required: Number
  "category": "food",           // Required: String (see valid categories below)
  "description": "Lunch",       // Required: String
  "webhook_token": "secret",    // Required: Your authentication token
  "date": "2024-01-15",        // Optional: YYYY-MM-DD format (default: today)
  "expense_datetime": "2024-01-15T12:30:00Z"  // Optional: ISO 8601 format (default: now)
}`}
                    </pre>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Valid Categories</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {["food", "transport", "shopping", "bills", "entertainment", "health", "education", "other"].map(
                      (cat) => (
                        <Badge key={cat} variant="outline">
                          {cat}
                        </Badge>
                      ),
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Success Response (201)</h3>
                  <div className="bg-gray-900 text-gray-100 p-4 rounded-lg">
                    <pre className="text-sm">
                      {`{
  "success": true,
  "message": "Expense added successfully!",
  "expense": {
    "id": "uuid",
    "amount": 25.50,
    "category": "food",
    "description": "Lunch",
    "date": "2024-01-15",
    "expense_datetime": "2024-01-15T12:30:00Z"
  }
}`}
                    </pre>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Error Responses</h3>
                  <div className="space-y-2">
                    <div className="bg-gray-50 p-3 rounded">
                      <Badge variant="destructive">401</Badge>
                      <span className="text-sm ml-2">Unauthorized - Invalid webhook token</span>
                    </div>
                    <div className="bg-gray-50 p-3 rounded">
                      <Badge variant="destructive">400</Badge>
                      <span className="text-sm ml-2">Bad Request - Missing or invalid fields</span>
                    </div>
                    <div className="bg-gray-50 p-3 rounded">
                      <Badge variant="destructive">500</Badge>
                      <span className="text-sm ml-2">Internal Server Error - Database or server issue</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">cURL Example</h3>
                  <div className="bg-gray-900 text-gray-100 p-4 rounded-lg relative">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute top-2 right-2 bg-transparent text-gray-400 hover:text-white"
                      onClick={() =>
                        copyToClipboard(
                          `curl -X POST ${webhookUrl} \\
  -H "Content-Type: application/json" \\
  -d '{
    "amount": 25.50,
    "category": "food",
    "description": "Lunch at cafe",
    "webhook_token": "your-secret-token-here"
  }'`,
                          "curl-example",
                        )
                      }
                    >
                      {copiedSection === "curl-example" ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                    <pre className="text-sm pr-12">
                      {`curl -X POST ${webhookUrl} \\
  -H "Content-Type: application/json" \\
  -d '{
    "amount": 25.50,
    "category": "food",
    "description": "Lunch at cafe",
    "webhook_token": "your-secret-token-here"
  }'`}
                    </pre>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Card>
          <CardHeader>
            <CardTitle>Need Help?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              If you run into any issues setting up the integrations, check out the documentation links or reach out for
              support.
            </p>
            <div className="flex gap-2 mt-4">
              <Button variant="outline" size="sm" onClick={() => window.open("https://n8n.io/docs", "_blank")}>
                <ExternalLink className="mr-2 h-4 w-4" />
                n8n Docs
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open("https://developers.facebook.com/docs/messenger-platform", "_blank")}
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                Messenger Docs
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
