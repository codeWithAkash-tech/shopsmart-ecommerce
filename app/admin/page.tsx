"use client"

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Heart, ShoppingCart, Star, Minus, Plus, ArrowLeft } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'
import { useToast } from '@/hooks/use-toast'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Image from 'next/image'
import Link from 'next/link'
import { getProductById, allProducts } from '@/data/products'

interface ProductData {
  id: number
  name: string
  description: string
  price: number
  originalPrice?: number
  images: string[]
  category: string
  rating: number
  reviews: number
  inStock: boolean
  features: string[]
  specifications: Record<string, string>
}

export default function ProductPage() {
  const params = useParams()
  const productId = parseInt(params.id as string)
  
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [product, setProduct] = useState<ProductData | null>(null)
  const [loading, setLoading] = useState(true)
  const { addItem } = useCart()
  const { toast } = useToast()

  useEffect(() => {
    console.log('Looking for product with ID:', productId) // Debug log
    
    // Find the product from our data using the helper function
    const foundProduct = getProductById(productId)
    console.log('Found product:', foundProduct) // Debug log
    
    if (foundProduct) {
      // Transform the product data to match our interface
      const productData: ProductData = {
        id: foundProduct.id,
        name: foundProduct.name,
        description: foundProduct.description || `Experience the premium quality of ${foundProduct.name}. This carefully crafted product combines style, functionality, and durability to meet your needs.`,
        price: foundProduct.price,
        originalPrice: foundProduct.originalPrice,
        images: [foundProduct.image],
        category: foundProduct.category,
        rating: foundProduct.rating,
        reviews: Math.floor(Math.random() * 200) + 50, // Random review count
        inStock: true,
        features: getProductFeatures(foundProduct.name, foundProduct.category),
        specifications: getProductSpecifications(foundProduct.name, foundProduct.category)
      }
      setProduct(productData)
    } else {
      console.log('Product not found for ID:', productId) // Debug log
    }
    setLoading(false)
  }, [productId])

  // Generate realistic features based on product name and category
  const getProductFeatures = (name: string, category: string): string[] => {
    const lowerName = name.toLowerCase()
    
    // Specific features based on product name
    if (lowerName.includes('headphones') || lowerName.includes('speaker')) {
      return ['Premium sound quality', 'Wireless connectivity', 'Long battery life', 'Noise cancellation', 'Comfortable design']
    }
    if (lowerName.includes('laptop') || lowerName.includes('gaming')) {
      return ['High-performance processor', 'Dedicated graphics card', 'Fast SSD storage', 'Full HD display', 'Advanced cooling system']
    }
    if (lowerName.includes('watch') || lowerName.includes('fitness')) {
      return ['Heart rate monitoring', 'GPS tracking', 'Water resistant', 'Long battery life', 'Health insights']
    }
    if (lowerName.includes('webcam') || lowerName.includes('4k')) {
      return ['4K Ultra HD recording', 'Auto-focus technology', 'Built-in microphone', 'Wide-angle lens', 'Plug and play setup']
    }
    if (lowerName.includes('charging') || lowerName.includes('wireless charger')) {
      return ['Fast wireless charging', 'Universal compatibility', 'LED charging indicator', 'Overcharge protection', 'Sleek design']
    }
    if (lowerName.includes('keyboard') || lowerName.includes('mechanical')) {
      return ['Mechanical switches', 'RGB backlighting', 'Programmable keys', 'Anti-ghosting', 'Durable construction']
    }
    if (lowerName.includes('mouse') || lowerName.includes('wireless mouse')) {
      return ['Precision tracking', 'Ergonomic design', 'Long battery life', 'Wireless connectivity', 'Customizable buttons']
    }
    if (lowerName.includes('tablet')) {
      return ['High-resolution display', 'All-day battery', 'Lightweight design', 'Fast performance', 'Multi-touch screen']
    }

    // Category-based features
    const commonFeatures: Record<string, string[]> = {
      'electronics': ['High-quality materials', 'Advanced technology', 'Energy efficient', 'User-friendly design', 'Warranty included'],
      'womens-fashion': ['Premium fabric quality', 'Comfortable fit', 'Stylish design', 'Easy care instructions', 'Versatile styling'],
      'mens-fashion': ['Durable construction', 'Classic design', 'Comfortable wear', 'Quality materials', 'Professional appearance'],
      'home-goods': ['Durable construction', 'Easy to clean', 'Space-saving design', 'Multi-functional', 'Modern aesthetic'],
      'beauty': ['Dermatologist tested', 'Natural ingredients', 'Suitable for all skin types', 'Long-lasting formula', 'Cruelty-free'],
      'sports': ['High-performance materials', 'Ergonomic design', 'Durable construction', 'Professional grade', 'Safety certified']
    }
    
    return commonFeatures[category] || commonFeatures['electronics']
  }

  // Generate realistic specifications based on product name and category
  const getProductSpecifications = (name: string, category: string): Record<string, string> => {
    const lowerName = name.toLowerCase()
    
    // Specific specs based on product name
    if (lowerName.includes('headphones')) {
      return {
        'Driver Size': '40mm',
        'Frequency Response': '20Hz - 20kHz',
        'Battery Life': '30 hours',
        'Charging Time': '2 hours',
        'Connectivity': 'Bluetooth 5.0'
      }
    }
    if (lowerName.includes('laptop') || lowerName.includes('gaming')) {
      return {
        'Processor': 'Intel Core i7',
        'Graphics': 'RTX 4070',
        'RAM': '16GB DDR4',
        'Storage': '512GB SSD',
        'Display': '15.6" Full HD'
      }
    }
    if (lowerName.includes('watch') || lowerName.includes('smart')) {
      return {
        'Display': '1.4" AMOLED',
        'Battery Life': '7 days',
        'Water Resistance': '5ATM',
        'Connectivity': 'Bluetooth, WiFi',
        'Sensors': 'Heart Rate, GPS'
      }
    }
    if (lowerName.includes('webcam') || lowerName.includes('4k')) {
      return {
        'Resolution': '4K Ultra HD',
        'Frame Rate': '30fps',
        'Field of View': '90 degrees',
        'Focus': 'Auto-focus',
        'Connectivity': 'USB 3.0'
      }
    }
    if (lowerName.includes('tablet')) {
      return {
        'Display': '10.1" IPS',
        'Resolution': '1920x1200',
        'Storage': '128GB',
        'RAM': '8GB',
        'Battery': '8000mAh'
      }
    }

    // Category-based specs
    const baseSpecs: Record<string, Record<string, string>> = {
      'electronics': {
        'Brand': 'ShopSmart',
        'Warranty': '1 Year',
        'Color': 'Black',
        'Weight': '500g',
        'Dimensions': '15 x 10 x 5 cm'
      },
      'womens-fashion': {
        'Material': '100% Cotton',
        'Care': 'Machine Wash',
        'Origin': 'Made in USA',
        'Sizes': 'XS-XL Available',
        'Color Options': 'Multiple Colors'
      },
      'mens-fashion': {
        'Material': 'Premium Cotton Blend',
        'Care': 'Machine Wash Cold',
        'Fit': 'Regular Fit',
        'Sizes': 'S-XXL Available',
        'Origin': 'Imported'
      },
      'home-goods': {
        'Material': 'High-Quality Materials',
        'Dimensions': '30 x 20 x 15 cm',
        'Weight': '1.2 kg',
        'Care': 'Easy Clean',
        'Warranty': '2 Years'
      },
      'beauty': {
        'Volume': '50ml',
        'Skin Type': 'All Skin Types',
        'Application': 'Daily Use',
        'Ingredients': 'Natural Formula',
        'Shelf Life': '24 Months'
      },
      'sports': {
        'Material': 'High-Performance Synthetic',
        'Weight': '800g',
        'Certification': 'Professional Grade',
        'Care': 'Wipe Clean',
        'Warranty': '1 Year'
      }
    }
    
    return baseSpecs[category] || baseSpecs['electronics']
  }

  const handleAddToCart = () => {
    if (!product) return
    
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0]
      })
    }
    
    toast({
      title: "Added to cart",
      description: `${quantity} ${product.name}(s) added to your cart.`,
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading product details...</p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-16">
            <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
            <p className="text-muted-foreground mb-8">The product you're looking for doesn't exist.</p>
            <Link href="/products">
              <Button>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Products
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-foreground">Products</Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <Card className="aspect-square">
              <CardContent className="p-0 h-full">
                <Image
                  src={product.images[selectedImage] || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover rounded-lg"
                />
              </CardContent>
            </Card>

            {/* Image Thumbnails - Show multiple if available */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImage === index ? 'border-primary' : 'border-muted'
                    }`}
                  >
                    <img
                      src={image || "/placeholder.svg"}
                      alt={`${product.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <Badge className="mb-2 capitalize">{product.category.replace('-', ' ')}</Badge>
              <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.floor(product.rating)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>
              <p className="text-muted-foreground leading-relaxed">{product.description}</p>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold">${product.price}</span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-muted-foreground line-through">
                    ${product.originalPrice}
                  </span>
                  <Badge className="bg-red-500">
                    Save ${(product.originalPrice - product.price).toFixed(2)}
                  </Badge>
                </>
              )}
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
              <span className="font-medium">Quantity:</span>
              <div className="flex items-center border rounded-lg">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="px-4 py-2 font-medium">{quantity}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button size="lg" className="flex-1" onClick={handleAddToCart}>
                <ShoppingCart className="h-4 w-4 mr-2" />
                Add to Cart
              </Button>
              <Button size="lg" variant="outline">
                <Heart className="h-4 w-4" />
              </Button>
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2">
              <div className={`h-2 w-2 rounded-full ${product.inStock ? 'bg-green-500' : 'bg-red-500'}`} />
              <span className="text-sm">
                {product.inStock ? 'In Stock - Ready to Ship' : 'Out of Stock'}
              </span>
            </div>

            {/* Product Details Tabs */}
            <Tabs defaultValue="features" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="features">Features</TabsTrigger>
                <TabsTrigger value="specs">Specifications</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>
              
              <TabsContent value="features" className="space-y-4">
                <h3 className="font-semibold">Key Features</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </TabsContent>
              
              <TabsContent value="specs" className="space-y-4">
                <h3 className="font-semibold">Technical Specifications</h3>
                <div className="grid gap-2">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b">
                      <span className="font-medium">{key}</span>
                      <span className="text-muted-foreground">{value}</span>
                    </div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="reviews" className="space-y-4">
                <div className="text-center py-8">
                  <div className="mb-4">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-5 w-5 ${
                              i < Math.floor(product.rating)
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-lg font-semibold">{product.rating}</span>
                    </div>
                    <p className="text-muted-foreground">Based on {product.reviews} reviews</p>
                  </div>
                  <p className="text-muted-foreground">
                    Customer reviews will be displayed here. This feature is coming soon!
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-8">You Might Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {allProducts
              .filter(p => p.category === product.category && p.id !== product.id)
              .slice(0, 4)
              .map((relatedProduct) => (
                <Link key={relatedProduct.id} href={`/products/${relatedProduct.id}`}>
                  <Card className="group hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-4">
                      <div className="aspect-square mb-4 overflow-hidden rounded-lg">
                        <Image
                          src={relatedProduct.image || "/placeholder.svg"}
                          alt={relatedProduct.name}
                          width={200}
                          height={200}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                        {relatedProduct.name}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className="font-bold">${relatedProduct.price}</span>
                        {relatedProduct.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through">
                            ${relatedProduct.originalPrice}
                          </span>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
