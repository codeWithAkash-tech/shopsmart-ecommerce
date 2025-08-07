import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'

const categories = [
  {
    id: 1,
    name: "Women's Fashion",
    description: "Trendy clothing and accessories for women",
    image: "/womens-fashion-dress.png",
    href: "/categories/womens-fashion",
    productCount: 245
  },
  {
    id: 2,
    name: "Men's Fashion",
    description: "Stylish apparel and accessories for men",
    image: "/mens-fashion-suit.png",
    href: "/categories/mens-fashion",
    productCount: 189
  },
  {
    id: 3,
    name: "Electronics",
    description: "Latest gadgets and electronic devices",
    image: "/electronics-laptop.png",
    href: "/categories/electronics",
    productCount: 156
  },
  {
    id: 4,
    name: "Home Goods",
    description: "Beautiful items for your home",
    image: "/home-decor-vase.png",
    href: "/categories/home-goods",
    productCount: 98
  },
  {
    id: 5,
    name: "Beauty Products",
    description: "Cosmetics and skincare essentials",
    image: "/beauty-cosmetics.png",
    href: "/categories/beauty",
    productCount: 134
  },
  {
    id: 6,
    name: "Sports & Fitness",
    description: "Equipment for active lifestyle",
    image: "/sports-equipment.png",
    href: "/categories/sports",
    productCount: 87
  }
]

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-4">All Categories</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Browse our complete collection of product categories
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link key={category.id} href={category.href}>
              <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <CardContent className="p-0">
                  <div className="relative h-64 overflow-hidden rounded-t-lg">
                    <Image
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-xl font-bold mb-1">{category.name}</h3>
                      <p className="text-sm opacity-90">{category.productCount} products</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-muted-foreground">{category.description}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}
