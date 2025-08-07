import { NextRequest, NextResponse } from 'next/server'
import { ObjectId } from 'mongodb'
import { getDatabase, collections } from '@/lib/mongodb'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const db = await getDatabase()
    const productId = new ObjectId(params.id)

    // Get product with category and reviews
    const product = await db.collection(collections.products)
      .aggregate([
        { $match: { _id: productId, status: 'active' } },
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
          $lookup: {
            from: collections.reviews,
            localField: '_id',
            foreignField: 'product_id',
            as: 'reviews',
            pipeline: [
              {
                $lookup: {
                  from: collections.users,
                  localField: 'user_id',
                  foreignField: '_id',
                  as: 'user'
                }
              },
              { $unwind: '$user' },
              {
                $project: {
                  rating: 1,
                  title: 1,
                  comment: 1,
                  created_at: 1,
                  is_verified: 1,
                  user_name: '$user.name'
                }
              },
              { $sort: { created_at: -1 } }
            ]
          }
        },
        {
          $addFields: {
            category_name: '$category.name',
            category_slug: '$category.slug'
          }
        },
        { $project: { category: 0 } }
      ])
      .toArray()

    if (product.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Product not found' },
        { status: 404 }
      )
    }

    // Get related products
    const relatedProducts = await db.collection(collections.products)
      .find({
        category_id: product[0].category_id,
        _id: { $ne: productId },
        status: 'active'
      })
      .sort({ rating: -1 })
      .limit(4)
      .project({
        name: 1,
        slug: 1,
        price: 1,
        original_price: 1,
        image_url: 1,
        rating: 1
      })
      .toArray()

    return NextResponse.json({
      success: true,
      product: {
        ...product[0],
        related_products: relatedProducts
      }
    })
  } catch (error) {
    console.error('Product fetch error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch product' },
      { status: 500 }
    )
  }
}
