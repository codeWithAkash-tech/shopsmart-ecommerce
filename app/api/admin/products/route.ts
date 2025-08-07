import { NextRequest, NextResponse } from 'next/server'
import { ObjectId } from 'mongodb'
import { getDatabase, collections } from '@/lib/mongodb'
import { verifyToken } from '@/lib/auth'
import { Product } from '@/lib/models/Product'
import { z } from 'zod'

const createProductSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().optional(),
  price: z.number().min(0),
  original_price: z.number().optional(),
  category_id: z.string(),
  image_url: z.string().optional(),
  images: z.array(z.string()).optional(),
  stock_quantity: z.number().min(0).default(0),
  is_featured: z.boolean().default(false),
  is_new: z.boolean().default(false),
  specifications: z.record(z.any()).optional(),
  features: z.array(z.string()).optional()
})

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get('auth-token')?.value
    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Authentication required' },
        { status: 401 }
      )
    }

    const decoded = verifyToken(token)
    if (!decoded || decoded.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: 'Admin access required' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const productData = createProductSchema.parse(body)

    const db = await getDatabase()

    const product: Product = {
      name: productData.name,
      slug: productData.slug,
      description: productData.description,
      price: productData.price,
      original_price: productData.original_price,
      category_id: new ObjectId(productData.category_id),
      image_url: productData.image_url,
      images: productData.images || [],
      stock_quantity: productData.stock_quantity,
      is_featured: productData.is_featured,
      is_new: productData.is_new,
      rating: 0,
      review_count: 0,
      specifications: productData.specifications || {},
      features: productData.features || [],
      status: 'active',
      created_at: new Date(),
      updated_at: new Date()
    }

    const result = await db.collection(collections.products).insertOne(product)

    return NextResponse.json({
      success: true,
      product_id: result.insertedId.toString()
    })
  } catch (error) {
    console.error('Product creation error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create product' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('auth-token')?.value
    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Authentication required' },
        { status: 401 }
      )
    }

    const decoded = verifyToken(token)
    if (!decoded || decoded.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: 'Admin access required' },
        { status: 403 }
      )
    }

    const db = await getDatabase()
    
    const products = await db.collection(collections.products)
      .aggregate([
        {
          $lookup: {
            from: collections.categories,
            localField: 'category_id',
            foreignField: '_id',
            as: 'category'
          }
        },
        { $unwind: '$category' },
        {
          $addFields: {
            category_name: '$category.name'
          }
        },
        { $project: { category: 0 } },
        { $sort: { created_at: -1 } }
      ])
      .toArray()

    return NextResponse.json({
      success: true,
      products
    })
  } catch (error) {
    console.error('Admin products fetch error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}
