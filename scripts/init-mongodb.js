const { MongoClient } = require('mongodb')

async function initMongoDB() {
  if (!process.env.MONGODB_URI) {
    console.error('MONGODB_URI environment variable is not set')
    console.log('Please add MONGODB_URI to your .env.local file')
    return
  }

  const client = new MongoClient(process.env.MONGODB_URI)
  
  try {
    console.log('Connecting to MongoDB...')
    await client.connect()
    console.log('✅ Connected to MongoDB successfully!')
    
    const db = client.db('shopsmart')
    
    // Test the connection
    await db.admin().ping()
    console.log('✅ Database ping successful!')
    
    // Create indexes for better performance
    console.log('Creating database indexes...')
    
    // Products indexes
    await db.collection('products').createIndex({ "name": "text", "description": "text" })
    await db.collection('products').createIndex({ "category_id": 1 })
    await db.collection('products').createIndex({ "status": 1 })
    await db.collection('products').createIndex({ "is_featured": -1, "rating": -1 })
    await db.collection('products').createIndex({ "slug": 1 }, { unique: true })
    
    // Users indexes
    await db.collection('users').createIndex({ "email": 1 }, { unique: true })
    
    // Orders indexes
    await db.collection('orders').createIndex({ "user_id": 1 })
    await db.collection('orders').createIndex({ "order_number": 1 }, { unique: true })
    
    // Reviews indexes
    await db.collection('reviews').createIndex({ "product_id": 1 })
    await db.collection('reviews').createIndex({ "user_id": 1, "product_id": 1 }, { unique: true })
    
    console.log('✅ Database indexes created successfully!')
    console.log('🎉 MongoDB initialization completed!')
    
  } catch (error) {
    console.error('❌ MongoDB initialization failed:', error.message)
    
    if (error.message.includes('authentication failed')) {
      console.log('\n💡 Authentication Tips:')
      console.log('1. Check your MongoDB username and password')
      console.log('2. Make sure your IP is whitelisted in MongoDB Atlas')
      console.log('3. Verify your connection string format')
    }
    
    if (error.message.includes('ENOTFOUND')) {
      console.log('\n💡 Connection Tips:')
      console.log('1. Check your internet connection')
      console.log('2. Verify your MongoDB cluster URL')
      console.log('3. Make sure your cluster is running')
    }
    
  } finally {
    await client.close()
    console.log('Connection closed.')
  }
}

// Run if called directly
if (require.main === module) {
  initMongoDB()
}

module.exports = { initMongoDB }
