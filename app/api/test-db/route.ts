import { NextResponse } from 'next/server'
import { getDatabase } from '@/lib/mongodb'

export async function GET() {
  try {
    const db = await getDatabase()
    
    // Test database connection
    await db.admin().ping()
    
    // Get collection counts
    const collections = await db.listCollections().toArray()
    const stats = {}
    
    for (const collection of collections) {
      const count = await db.collection(collection.name).countDocuments()
      stats[collection.name] = count
    }
    
    return NextResponse.json({
      success: true,
      message: 'Database connection successful',
      database: 'shopsmart',
      collections: stats
    })
  } catch (error) {
    console.error('Database test error:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Database connection failed',
        details: error.message 
      },
      { status: 500 }
    )
  }
}
