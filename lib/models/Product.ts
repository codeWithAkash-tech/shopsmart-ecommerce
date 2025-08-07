import { ObjectId } from 'mongodb'

export interface Product {
  _id?: ObjectId
  name: string
  slug: string
  description?: string
  price: number
  original_price?: number
  category_id: ObjectId
  image_url?: string
  images?: string[]
  stock_quantity: number
  is_featured: boolean
  is_new: boolean
  rating: number
  review_count: number
  specifications?: Record<string, any>
  features?: string[]
  status: 'active' | 'inactive' | 'draft'
  created_at: Date
  updated_at: Date
}

export interface Category {
  _id?: ObjectId
  name: string
  slug: string
  description?: string
  image_url?: string
  created_at: Date
}
