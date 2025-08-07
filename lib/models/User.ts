import { ObjectId } from 'mongodb'

export interface User {
  _id?: ObjectId
  email: string
  password_hash: string
  name: string
  role: 'customer' | 'admin'
  avatar_url?: string
  created_at: Date
  updated_at: Date
}

export interface UserResponse {
  id: string
  email: string
  name: string
  role: string
  avatar_url?: string
}

export function transformUser(user: User): UserResponse {
  return {
    id: user._id?.toString() || '',
    email: user.email,
    name: user.name,
    role: user.role,
    avatar_url: user.avatar_url
  }
}
