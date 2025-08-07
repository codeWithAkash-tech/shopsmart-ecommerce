const { MongoClient, ObjectId } = require('mongodb')
const bcrypt = require('bcryptjs')

async function seedData() {
  if (!process.env.MONGODB_URI) {
    console.error('❌ MONGODB_URI environment variable is not set')
    console.log('Please add MONGODB_URI to your .env.local file')
    return
  }

  const client = new MongoClient(process.env.MONGODB_URI)
  
  try {
    console.log('🌱 Starting database seeding...')
    await client.connect()
    
    const db = client.db('shopsmart')
    
    // Clear existing data (optional - comment out if you want to keep existing data)
    console.log('🧹 Clearing existing data...')
    await db.collection('categories').deleteMany({})
    await db.collection('products').deleteMany({})
    await db.collection('users').deleteMany({})
    
    // Seed categories
    console.log('📂 Creating categories...')
    const categories = [
      {
        name: 'Electronics',
        slug: 'electronics',
        description: 'Latest gadgets and electronic devices',
        image_url: '/electronics-laptop.png',
        created_at: new Date()
      },
      {
        name: "Women's Fashion",
        slug: 'womens-fashion',
        description: 'Trendy clothing and accessories for women',
        image_url: '/womens-fashion-dress.png',
        created_at: new Date()
      },
      {
        name: "Men's Fashion",
        slug: 'mens-fashion',
        description: 'Stylish apparel and accessories for men',
        image_url: '/mens-fashion-suit.png',
        created_at: new Date()
      },
      {
        name: 'Home Goods',
        slug: 'home-goods',
        description: 'Beautiful items for your home',
        image_url: '/home-decor-vase.png',
        created_at: new Date()
      },
      {
        name: 'Beauty Products',
        slug: 'beauty',
        description: 'Cosmetics and skincare essentials',
        image_url: '/beauty-cosmetics.png',
        created_at: new Date()
      },
      {
        name: 'Sports & Fitness',
        slug: 'sports',
        description: 'Equipment for active lifestyle',
        image_url: '/sports-equipment.png',
        created_at: new Date()
      }
    ]
    
    const categoryResult = await db.collection('categories').insertMany(categories)
    console.log(`✅ Created ${categoryResult.insertedCount} categories`)
    
    // Get category IDs for products
    const categoryDocs = await db.collection('categories').find({}).toArray()
    const categoryMap = {}
    categoryDocs.forEach(cat => {
      categoryMap[cat.slug] = cat._id
    })
    
    // Seed sample products
    console.log('🛍️ Creating products...')
    const products = [
      {
        name: 'Wireless Headphones Pro',
        slug: 'wireless-headphones-pro',
        description: 'Premium wireless headphones with active noise cancellation and superior sound quality.',
        price: 199.99,
        original_price: 249.99,
        category_id: categoryMap['electronics'],
        image_url: '/wireless-headphones.png',
        images: ['/wireless-headphones.png'],
        stock_quantity: 50,
        is_featured: true,
        is_new: false,
        rating: 4.8,
        review_count: 124,
        specifications: {
          'Driver Size': '40mm',
          'Frequency Response': '20Hz - 20kHz',
          'Battery Life': '30 hours',
          'Charging Time': '2 hours',
          'Weight': '250g'
        },
        features: ['Active Noise Cancellation', '30-hour battery life', 'Quick charge technology'],
        status: 'active',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Smart Watch Series 5',
        slug: 'smart-watch-series-5',
        description: 'Advanced fitness tracking and health monitoring smartwatch.',
        price: 299.99,
        category_id: categoryMap['electronics'],
        image_url: '/smartwatch-lifestyle.png',
        images: ['/smartwatch-lifestyle.png'],
        stock_quantity: 30,
        is_featured: true,
        is_new: false,
        rating: 4.6,
        review_count: 89,
        specifications: {
          'Display': '1.4" AMOLED',
          'Battery Life': '7 days',
          'Water Resistance': '5ATM'
        },
        features: ['Heart rate monitoring', 'GPS tracking', 'Water resistant'],
        status: 'active',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Leather Handbag',
        slug: 'leather-handbag',
        description: 'Premium leather handbag with multiple compartments.',
        price: 159.99,
        category_id: categoryMap['womens-fashion'],
        image_url: '/leather-handbag.png',
        images: ['/leather-handbag.png'],
        stock_quantity: 25,
        is_featured: true,
        is_new: true,
        rating: 4.9,
        review_count: 67,
        specifications: {
          'Material': 'Genuine Leather',
          'Dimensions': '12" x 8" x 4"'
        },
        features: ['Genuine leather', 'Multiple compartments', 'Adjustable strap'],
        status: 'active',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Running Shoes',
        slug: 'running-shoes',
        description: 'High-performance running shoes with advanced cushioning.',
        price: 129.99,
        original_price: 159.99,
        category_id: categoryMap['mens-fashion'],
        image_url: '/running-shoes-on-track.png',
        images: ['/running-shoes-on-track.png'],
        stock_quantity: 40,
        is_featured: false,
        is_new: false,
        rating: 4.7,
        review_count: 156,
        specifications: {
          'Upper Material': 'Mesh and Synthetic',
          'Sole': 'Rubber with Air Cushioning'
        },
        features: ['Advanced cushioning', 'Breathable mesh', 'Durable rubber sole'],
        status: 'active',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Coffee Maker',
        slug: 'coffee-maker',
        description: 'Programmable coffee maker with thermal carafe.',
        price: 89.99,
        category_id: categoryMap['home-goods'],
        image_url: '/modern-coffee-maker.png',
        images: ['/modern-coffee-maker.png'],
        stock_quantity: 20,
        is_featured: false,
        is_new: false,
        rating: 4.5,
        review_count: 89,
        specifications: {
          'Capacity': '12 cups',
          'Carafe': 'Thermal stainless steel'
        },
        features: ['Programmable timer', 'Thermal carafe', 'Auto shut-off'],
        status: 'active',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'Bluetooth Speaker',
        slug: 'bluetooth-speaker',
        description: 'Portable speaker with rich bass and long battery life.',
        price: 79.99,
        category_id: categoryMap['electronics'],
        image_url: '/bluetooth-speaker.png',
        images: ['/bluetooth-speaker.png'],
        stock_quantity: 35,
        is_featured: false,
        is_new: false,
        rating: 4.4,
        review_count: 203,
        specifications: {
          'Battery Life': '12 hours',
          'Connectivity': 'Bluetooth 5.0'
        },
        features: ['Waterproof design', 'Long battery life', 'Rich bass'],
        status: 'active',
        created_at: new Date(),
        updated_at: new Date()
      }
    ]
    
    const productResult = await db.collection('products').insertMany(products)
    console.log(`✅ Created ${productResult.insertedCount} products`)
    
    // Create admin user
    console.log('👤 Creating admin user...')
    const adminPassword = await bcrypt.hash('admin123', 12)
    
    const adminUser = {
      email: 'admin@shopsmart.com',
      password_hash: adminPassword,
      name: 'Admin User',
      role: 'admin',
      created_at: new Date(),
      updated_at: new Date()
    }
    
    await db.collection('users').insertOne(adminUser)
    console.log('✅ Created admin user (admin@shopsmart.com / admin123)')
    
    console.log('\n🎉 Database seeding completed successfully!')
    console.log('\n📋 Summary:')
    console.log(`   Categories: ${categoryResult.insertedCount}`)
    console.log(`   Products: ${productResult.insertedCount}`)
    console.log(`   Admin user: 1`)
    console.log('\n🚀 You can now start your application with: npm run dev')
    
  } catch (error) {
    console.error('❌ Database seeding failed:', error.message)
    
    if (error.code === 11000) {
      console.log('\n💡 Duplicate Key Error:')
      console.log('Some data already exists. Try clearing the database first or use different values.')
    }
    
  } finally {
    await client.close()
  }
}

// Run if called directly
if (require.main === module) {
  seedData()
}

module.exports = { seedData }
