import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Image from 'next/image'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Sparkles, Heart, ShoppingCart } from 'lucide-react'
import { allProducts } from '@/data/products'

const newArrivals = allProducts.filter(product => product.isNew).map(product => ({
  id: product.id,
  name: product.name,
  price: product.price,
  image: product.image,
  category: product.category,
  rating: product.rating,
  isNew: true,
  arrivedDate: ["Just arrived", "2 days ago", "3 days ago", "1 week ago"][Math.floor(Math.random() * 4)]
}))

export default function NewArrivalsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 px-4 py-2 rounded-full mb-4">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">Fresh & New</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight mb-4">New Arrivals</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover the latest additions to our collection. Be the first to get your hands on these exciting new products.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          <Button variant="default" size="sm">All Categories</Button>
          <Button variant="outline" size="sm">Electronics</Button>
          <Button variant="outline" size="sm">Fashion</Button>
          <Button variant="outline" size="sm">Beauty</Button>
          <Button variant="outline" size="sm">Home</Button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {newArrivals.map((product) => (
            <Card key={product.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className="relative overflow-hidden">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <Badge className="bg-green-500 hover:bg-green-600">New</Badge>
                  <Badge variant="outline" className="bg-white/90 text-black">
                    {product.arrivedDate}
                  </Badge>
                </div>

                {/* Action Buttons */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button size="icon" variant="secondary" className="h-8 w-8">
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>

                {/* Quick Add to Cart */}
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button className="w-full">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">{product.category}</Badge>
                    <div className="flex items-center">
                      <span className="text-yellow-400">★</span>
                      <span className="text-sm text-muted-foreground ml-1">{product.rating}</span>
                    </div>
                  </div>
                  
                  <Link href={`/products/${product.id}`}>
                    <h3 className="font-semibold text-lg hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                  </Link>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold">${product.price}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Load More Products
          </Button>
        </div>

        {/* Newsletter Section */}
        <div className="mt-16 text-center bg-gradient-to-r from-primary/10 to-blue-500/10 rounded-2xl p-8">
          <Sparkles className="h-12 w-12 mx-auto mb-4 text-primary" />
          <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
          <p className="text-muted-foreground mb-6">
            Be the first to know when new products arrive. Get exclusive early access to our latest collections.
          </p>
          <div className="flex max-w-md mx-auto gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 border rounded-lg"
            />
            <Button>Notify Me</Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
