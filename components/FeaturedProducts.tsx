"use client"

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Heart, ShoppingCart, Eye } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'
import { useToast } from '@/hooks/use-toast'

const featuredProducts = [
  {
    id: 1,
    name: "Wireless Headphones",
    description: "Immersive sound experience",
    price: 199.99,
    originalPrice: 249.99,
    image: "/wireless-headphones.png",
    category: "Electronics",
    rating: 4.8,
    isNew: true,
    isSale: true
  },
  {
    id: 2,
    name: "Smart Watch",
    description: "Track your fitness goals",
    price: 299.99,
    image: "/smartwatch-lifestyle.png",
    category: "Electronics",
    rating: 4.6,
    isNew: false,
    isSale: false
  },
  {
    id: 3,
    name: "Leather Handbag",
    description: "Stylish and durable",
    price: 159.99,
    image: "/leather-handbag.png",
    category: "Fashion",
    rating: 4.9,
    isNew: true,
    isSale: false
  },
  {
    id: 4,
    name: "Running Shoes",
    description: "Comfortable and supportive",
    price: 129.99,
    originalPrice: 159.99,
    image: "/running-shoes-on-track.png",
    category: "Fashion",
    rating: 4.7,
    isNew: false,
    isSale: true
  },
  {
    id: 5,
    name: "Coffee Maker",
    description: "Brew your perfect cup",
    price: 89.99,
    image: "/modern-coffee-maker.png",
    category: "Home",
    rating: 4.5,
    isNew: false,
    isSale: false
  },
  {
    id: 6,
    name: "Bluetooth Speaker",
    description: "Portable and powerful",
    price: 79.99,
    image: "/bluetooth-speaker.png",
    category: "Electronics",
    rating: 4.4,
    isNew: false,
    isSale: false
  },
  {
    id: 13,
    name: "Silk Evening Dress",
    description: "Elegant and sophisticated",
    price: 249.99,
    image: "/silk-evening-dress.png",
    category: "Fashion",
    rating: 4.9,
    isNew: true,
    isSale: false
  },
  {
    id: 14,
    name: "Gaming Laptop",
    description: "High-performance gaming",
    price: 1299.99,
    originalPrice: 1499.99,
    image: "/gaming-laptop.png",
    category: "Electronics",
    rating: 4.8,
    isNew: false,
    isSale: true
  }
]

export default function FeaturedProducts() {
  const [wishlist, setWishlist] = useState<number[]>([])
  const { addItem } = useCart()
  const { toast } = useToast()

  const toggleWishlist = (productId: number) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    )
  }

  const handleAddToCart = (product: typeof featuredProducts[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    })
    
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    })
  }

  return (
    <section className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Featured Products</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our handpicked selection of trending products
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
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
                  {product.isNew && (
                    <Badge className="bg-green-500 hover:bg-green-600">New</Badge>
                  )}
                  {product.isSale && (
                    <Badge className="bg-red-500 hover:bg-red-600">Sale</Badge>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    size="icon"
                    variant="secondary"
                    onClick={() => toggleWishlist(product.id)}
                    className="h-8 w-8"
                  >
                    <Heart 
                      className={`h-4 w-4 ${wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : ''}`} 
                    />
                  </Button>
                  <Link href={`/products/${product.id}`}>
                    <Button size="icon" variant="secondary" className="h-8 w-8">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>

                {/* Quick Add to Cart */}
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button 
                    className="w-full"
                    onClick={() => handleAddToCart(product)}
                  >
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
                  
                  <h3 className="font-semibold text-lg">{product.name}</h3>
                  <p className="text-muted-foreground text-sm">{product.description}</p>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        ${product.originalPrice}
                      </span>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/products">
            <Button size="lg" variant="outline">
              View All Products
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
