import { NextRequest, NextResponse } from 'next/server'
import { ObjectId } from 'mongodb'
import { getDatabase, collections } from '@/lib/mongodb'
import { verifyToken } from '@/lib/auth'
import { createPaymentIntent } from '@/lib/stripe'
import { Order, OrderItem } from '@/lib/models/Order'
import { z } from 'zod'

const createOrderSchema = z.object({
  items: z.array(z.object({
    product_id: z.string(),
    quantity: z.number().min(1),
    price: z.number().min(0)
  })),
  shipping_address: z.object({
    name: z.string(),
    address: z.string(),
    city: z.string(),
    state: z.string(),
    zip_code: z.string(),
    country: z.string()
  }),
  billing_address: z.object({
    name: z.string(),
    address: z.string(),
    city: z.string(),
    state: z.string(),
    zip_code: z.string(),
    country: z.string()
  }),
  payment_method: z.string()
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
    const orderData = createOrderSchema.parse(body)

    const db = await getDatabase()

    // Get product details for order items
    const productIds = orderData.items.map(item => new ObjectId(item.product_id))
    const products = await db.collection(collections.products)
      .find({ _id: { $in: productIds } })
      .toArray()

    const orderItems: OrderItem[] = orderData.items.map(item => {
      const product = products.find(p => p._id.toString() === item.product_id)
      return {
        product_id: new ObjectId(item.product_id),
        product_name: product?.name || 'Unknown Product',
        product_image: product?.image_url,
        quantity: item.quantity,
        price: item.price
      }
    })

    // Calculate total amount
    const totalAmount = orderItems.reduce(
      (sum, item) => sum + (item.price * item.quantity),
      0
    )

    // Generate order number
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`

    // Create payment intent
    const paymentIntent = await createPaymentIntent(totalAmount)

    // Create order
    const order: Order = {
      user_id: new ObjectId(decoded.userId),
      order_number: orderNumber,
      status: 'pending',
      total_amount: totalAmount,
      items: orderItems,
      shipping_address: orderData.shipping_address,
      billing_address: orderData.billing_address,
      payment_method: orderData.payment_method,
      payment_status: 'pending',
      payment_intent_id: paymentIntent.id,
      created_at: new Date(),
      updated_at: new Date()
    }

    const result = await db.collection(collections.orders).insertOne(order)

    return NextResponse.json({
      success: true,
      order: {
        id: result.insertedId.toString(),
        order_number: orderNumber,
        total_amount: totalAmount,
        client_secret: paymentIntent.client_secret
      }
    })
  } catch (error) {
    console.error('Order creation error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create order' },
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
    if (!decoded) {
      return NextResponse.json(
        { success: false, error: 'Invalid token' },
        { status: 401 }
      )
    }

    const db = await getDatabase()
    
    const orders = await db.collection<Order>(collections.orders)
      .find({ user_id: new ObjectId(decoded.userId) })
      .sort({ created_at: -1 })
      .toArray()

    return NextResponse.json({
      success: true,
      orders
    })
  } catch (error) {
    console.error('Orders fetch error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch orders' },
      { status: 500 }
    )
  }
}
