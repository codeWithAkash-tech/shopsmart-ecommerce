import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Image from 'next/image'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Clock, Percent } from 'lucide-react'
import { allProducts } from '@/data/products'

const deals = allProducts.filter(product => product.isSale).map(product => ({
  id: product.id,
  name: product.name,
  originalPrice: product.originalPrice || product.price * 1.25,
  salePrice: product.price,
  discount: product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 20,
  image: product.image,
  category: product.category,
  timeLeft: ["1 day left", "2 days left", "3 days left", "5 days left"][Math.floor(Math.random() * 4)],
  featured: product.rating >= 4.7
}))

export default function DealsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-4 py-2 rounded-full mb-4">
            <Percent className="h-4 w-4" />
            <span className="text-sm font-medium">Limited Time Offers</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight mb-4">Amazing Deals</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Don't miss out on these incredible savings! Limited time offers on your favorite products.
          </p>
        </div>

        {/* Featured Deals */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Featured Deals</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {deals.filter(deal => deal.featured).map((deal) => (
              <Card key={deal.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="relative">
                  <Image
                    src={deal.image || "/placeholder.svg"}
                    alt={deal.name}
                    width={600}
                    height={300}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-4 left-4 bg-red-500 hover:bg-red-600 text-white">
                    {deal.discount}% OFF
                  </Badge>
                  <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {deal.timeLeft}
                  </div>
                </div>
                <CardContent className="p-6">
                  <Badge variant="outline" className="mb-2">{deal.category}</Badge>
                  <h3 className="text-xl font-bold mb-2">{deal.name}</h3>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl font-bold text-red-600">${deal.salePrice}</span>
                    <span className="text-lg text-muted-foreground line-through">${deal.originalPrice}</span>
                    <span className="text-sm bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 px-2 py-1 rounded">
                      Save ${(deal.originalPrice - deal.salePrice).toFixed(2)}
                    </span>
                  </div>
                  <Link href={`/products/${deal.id}`}>
                    <Button className="w-full">Shop Now</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* All Deals */}
        <div>
          <h2 className="text-2xl font-bold mb-6">All Deals</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {deals.map((deal) => (
              <Card key={deal.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="relative">
                  <Image
                    src={deal.image || "/placeholder.svg"}
                    alt={deal.name}
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-3 left-3 bg-red-500 hover:bg-red-600 text-white text-xs">
                    {deal.discount}% OFF
                  </Badge>
                </div>
                <CardContent className="p-4">
                  <Badge variant="outline" className="mb-2 text-xs">{deal.category}</Badge>
                  <h3 className="font-semibold mb-2 text-sm">{deal.name}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg font-bold text-red-600">${deal.salePrice}</span>
                    <span className="text-sm text-muted-foreground line-through">${deal.originalPrice}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {deal.timeLeft}
                    </span>
                  </div>
                  <Link href={`/products/${deal.id}`}>
                    <Button size="sm" className="w-full">Shop Deal</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16 text-center bg-muted/50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-4">Never Miss a Deal</h3>
          <p className="text-muted-foreground mb-6">
            Subscribe to our newsletter and be the first to know about exclusive offers and flash sales.
          </p>
          <div className="flex max-w-md mx-auto gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 border rounded-lg"
            />
            <Button>Subscribe</Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
