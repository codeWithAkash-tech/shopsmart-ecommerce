import { NextRequest, NextResponse } from 'next/server'
import { ObjectId } from 'mongodb'
import { getDatabase, collections } from '@/lib/mongodb'
import { verifyToken } from '@/lib/auth'
import { z } from 'zod'

const createReviewSchema = z.object({
  product_id: z.string(),
  rating: z.number().min(1).max(5),
  title: z.string().min(1).max(255),
  comment: z.string().min(1).max(1000)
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
    if (!decoded) {
      return NextResponse.json(
        { success: false, error: 'Invalid token' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const reviewData = createReviewSchema.parse(body)

    const db = await getDatabase()
    const productId = new ObjectId(reviewData.product_id)
    const userId = new ObjectId(decoded.userId)

    // Check if user has already reviewed this product
    const existingReview = await db.collection(collections.reviews).findOne({
      user_id: userId,
      product_id: productId
    })

    if (existingReview) {
      return NextResponse.json(
        { success: false, error: 'You have already reviewed this product' },
        { status: 400 }
      )
    }

    // Create review
    const review = {
      user_id: userId,
      product_id: productId,
      rating: reviewData.rating,
      title: reviewData.title,
      comment: reviewData.comment,
      is_verified: false,
      created_at: new Date()
    }

    const result = await db.collection(collections.reviews).insertOne(review)

    // Update product rating
    const reviews = await db.collection(collections.reviews)
      .find({ product_id: productId })
      .toArray()

    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    const reviewCount = reviews.length

    await db.collection(collections.products).updateOne(
      { _id: productId },
      {
        $set: {
          rating: Math.round(avgRating * 10) / 10,
          review_count: reviewCount,
          updated_at: new Date()
        }
      }
    )

    return NextResponse.json({
      success: true,
      review_id: result.insertedId.toString()
    })
  } catch (error) {
    console.error('Review creation error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create review' },
      { status: 500 }
    )
  }
}
