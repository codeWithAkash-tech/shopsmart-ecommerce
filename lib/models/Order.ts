import { ObjectId } from 'mongodb'

export interface Order {
  _id?: ObjectId
  user_id: ObjectId
  order_number: string
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  total_amount: number
  items: OrderItem[]
  shipping_address: Address
  billing_address: Address
  payment_method: string
  payment_status: 'pending' | 'paid' | 'failed' | 'refunded'
  payment_intent_id?: string
  notes?: string
  created_at: Date
  updated_at: Date
}

export interface OrderItem {
  product_id: ObjectId
  product_name: string
  product_image?: string
  quantity: number
  price: number
}

export interface Address {
  name: string
  address: string
  city: string
  state: string
  zip_code: string
  country: string
}
