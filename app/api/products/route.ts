import { NextRequest, NextResponse } from 'next/server'
import { ObjectId } from 'mongodb'
import { getDatabase, collections } from '@/lib/mongodb'
import { Product } from '@/lib/models/Product'
import { z } from 'zod'

const querySchema = z.object({
  category: z.string().optional(),
  search: z.string().optional(),
  sort: z.enum(['price_asc', 'price_desc', 'rating', 'newest', 'featured']).optional(),
  page: z.string().transform(Number).optional(),
  limit: z.string().transform(Number).optional(),
  minPrice: z.string().transform(Number).optional(),
  maxPrice: z.string().transform(Number).optional(),
})

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const params = querySchema.parse(Object.fromEntries(searchParams))
    
    const {
      category,
      search,
      sort = 'featured',
      page = 1,
      limit = 12,
      minPrice,
      maxPrice
    } = params

    const db = await getDatabase()
    
    // Build query
    const query: any = { status: 'active' }
    
    // Category filter
    if (category) {
      const categoryDoc = await db.collection(collections.categories).findOne({ slug: category })
      if (categoryDoc) {
        query.category_id = categoryDoc._id
      }
    }

    // Search filter
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ]
    }

    // Price filters
    if (minPrice !== undefined || maxPrice !== undefined) {
      query.price = {}
      if (minPrice !== undefined) query.price.$gte = minPrice
      if (maxPrice !== undefined) query.price.$lte = maxPrice
    }

    // Sorting
    let sortQuery: any = {}
    switch (sort) {
      case 'price_asc':
        sortQuery = { price: 1 }
        break
      case 'price_desc':
        sortQuery = { price: -1 }
        break
      case 'rating':
        sortQuery = { rating: -1 }
        break
      case 'newest':
        sortQuery = { created_at: -1 }
        break
      case 'featured':
      default:
        sortQuery = { is_featured: -1, rating: -1 }
        break
    }

    // Get products with pagination
    const skip = (page - 1) * limit
    
    const [products, total] = await Promise.all([
      db.collection<Product>(collections.products)
        .aggregate([
          { $match: query },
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
              category_name: '$category.name',
              category_slug: '$category.slug'
            }
          },
          { $project: { category: 0 } },
          { $sort: sortQuery },
          { $skip: skip },
          { $limit: limit }
        ])
        .toArray(),
      db.collection(collections.products).countDocuments(query)
    ])

    return NextResponse.json({
      success: true,
      products,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Products fetch error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}
