import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { ObjectId } from 'mongodb'
import { getDatabase, collections } from './mongodb'
import { User, UserResponse, transformUser } from './models/User'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

export function generateToken(user: UserResponse): string {
  return jwt.sign(
    { 
      userId: user.id, 
      email: user.email, 
      role: user.role 
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  )
}

export function verifyToken(token: string): any {
  try {
    return jwt.verify(token, JWT_SECRET)
  } catch (error) {
    return null
  }
}

export async function createUser(email: string, password: string, name: string): Promise<UserResponse> {
  const db = await getDatabase()
  const hashedPassword = await hashPassword(password)
  
  const user: User = {
    email,
    password_hash: hashedPassword,
    name,
    role: 'customer',
    created_at: new Date(),
    updated_at: new Date()
  }
  
  const result = await db.collection(collections.users).insertOne(user)
  
  return {
    id: result.insertedId.toString(),
    email: user.email,
    name: user.name,
    role: user.role,
    avatar_url: user.avatar_url
  }
}

export async function authenticateUser(email: string, password: string): Promise<UserResponse | null> {
  const db = await getDatabase()
  
  const user = await db.collection<User>(collections.users).findOne({ email })
  
  if (!user) {
    return null
  }
  
  const isValid = await verifyPassword(password, user.password_hash)
  
  if (!isValid) {
    return null
  }
  
  return transformUser(user)
}

export async function getUserById(id: string): Promise<UserResponse | null> {
  const db = await getDatabase()
  
  const user = await db.collection<User>(collections.users).findOne({ 
    _id: new ObjectId(id) 
  })
  
  return user ? transformUser(user) : null
}
