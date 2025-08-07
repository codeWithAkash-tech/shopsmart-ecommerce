import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'

const categories = [
  {
    id: 1,
    name: "Women's Fashion",
    image: "/womens-fashion-dress.png",
    href: "/categories/womens-fashion",
    color: "bg-pink-50 dark:bg-pink-950/20"
  },
  {
    id: 2,
    name: "Men's Fashion",
    image: "/mens-fashion-suit.png",
    href: "/categories/mens-fashion",
    color: "bg-blue-50 dark:bg-blue-950/20"
  },
  {
    id: 3,
    name: "Electronics",
    image: "/electronics-laptop.png",
    href: "/categories/electronics",
    color: "bg-gray-50 dark:bg-gray-950/20"
  },
  {
    id: 4,
    name: "Home Goods",
    image: "/home-decor-vase.png",
    href: "/categories/home-goods",
    color: "bg-amber-50 dark:bg-amber-950/20"
  },
  {
    id: 5,
    name: "Beauty Products",
    image: "/beauty-cosmetics.png",
    href: "/categories/beauty",
    color: "bg-rose-50 dark:bg-rose-950/20"
  }
]

export default function CategorySection() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Shop by Category</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our wide range of products across different categories
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((category) => (
            <Link key={category.id} href={category.href}>
              <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className={`${category.color} rounded-lg p-4 mb-4 group-hover:scale-105 transition-transform`}>
                    <Image
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      width={200}
                      height={200}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </div>
                  <h3 className="font-semibold text-center group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
