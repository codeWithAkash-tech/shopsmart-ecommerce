import Header from '@/components/Header'
import DatabaseStatus from '@/components/DatabaseStatus'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, Circle, Database, Key, CreditCard } from 'lucide-react'

export default function SetupPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-4">Setup Your E-commerce Store</h1>
            <p className="text-muted-foreground">
              Follow these steps to get your professional e-commerce platform running
            </p>
          </div>

          {/* Database Status */}
          <DatabaseStatus />

          {/* Setup Steps */}
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Step 1: Database Setup
                </CardTitle>
                <CardDescription>
                  Configure your MongoDB database connection
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-medium">Environment Variables Needed:</h4>
                  <div className="bg-muted p-3 rounded font-mono text-sm">
                    <div>MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/shopsmart</div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium">MongoDB Atlas Setup:</h4>
                  <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
                    <li>Create a free MongoDB Atlas account</li>
                    <li>Create a new cluster</li>
                    <li>Create a database user</li>
                    <li>Whitelist your IP address (0.0.0.0/0 for development)</li>
                    <li>Get your connection string</li>
                  </ol>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium">Initialize Database:</h4>
                  <div className="bg-muted p-3 rounded font-mono text-sm">
                    <div>npm run db:seed</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="h-5 w-5" />
                  Step 2: Authentication Setup
                </CardTitle>
                <CardDescription>
                  Configure JWT authentication
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-medium">Environment Variable:</h4>
                  <div className="bg-muted p-3 rounded font-mono text-sm">
                    <div>JWT_SECRET=your_super_secure_random_string_here</div>
                  </div>
                </div>
                
                <div className="text-sm text-muted-foreground">
                  Generate a secure random string for JWT token signing. You can use:
                  <div className="bg-muted p-2 rounded font-mono text-xs mt-1">
                    node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Step 3: Payment Setup (Optional)
                </CardTitle>
                <CardDescription>
                  Configure Stripe for payment processing
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-medium">Environment Variables:</h4>
                  <div className="bg-muted p-3 rounded font-mono text-sm space-y-1">
                    <div>STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key</div>
                    <div>STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key</div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium">Stripe Setup:</h4>
                  <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
                    <li>Create a Stripe account</li>
                    <li>Get your test API keys from the Stripe dashboard</li>
                    <li>Add the keys to your environment variables</li>
                    <li>Test with card number: 4242 4242 4242 4242</li>
                  </ol>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Start Commands</CardTitle>
                <CardDescription>
                  Run these commands to get started
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-muted p-4 rounded font-mono text-sm space-y-2">
                  <div># Install dependencies</div>
                  <div>npm install</div>
                  <div></div>
                  <div># Set up environment variables</div>
                  <div>cp .env.example .env.local</div>
                  <div># Edit .env.local with your values</div>
                  <div></div>
                  <div># Initialize and seed database</div>
                  <div>npm run db:seed</div>
                  <div></div>
                  <div># Start development server</div>
                  <div>npm run dev</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Admin Access</CardTitle>
                <CardDescription>
                  Default admin credentials (change after first login)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded border border-blue-200 dark:border-blue-800">
                  <div className="space-y-2">
                    <div><strong>URL:</strong> /admin</div>
                    <div><strong>Email:</strong> admin@shopsmart.com</div>
                    <div><strong>Password:</strong> admin123</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
