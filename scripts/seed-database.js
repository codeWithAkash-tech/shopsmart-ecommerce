const { neon } = require('@neondatabase/serverless')

const sql = neon(process.env.DATABASE_URL)

async function seedDatabase() {
  try {
    console.log('Starting database seeding...')

    // Seed categories
    await sql`
      INSERT INTO categories (name, slug, description, image_url) VALUES
      ('Electronics', 'electronics', 'Latest gadgets and electronic devices', '/electronics-laptop.png'),
      ('Women''s Fashion', 'womens-fashion', 'Trendy clothing and accessories for women', '/womens-fashion-dress.png'),
      ('Men''s Fashion', 'mens-fashion', 'Stylish apparel and accessories for men', '/mens-fashion-suit.png'),
      ('Home Goods', 'home-goods', 'Beautiful items for your home', '/home-decor-vase.png'),
      ('Beauty Products', 'beauty', 'Cosmetics and skincare essentials', '/beauty-cosmetics.png'),
      ('Sports & Fitness', 'sports', 'Equipment for active lifestyle', '/sports-equipment.png')
      ON CONFLICT (slug) DO NOTHING
    `

    // Get category IDs
    const categories = await sql`SELECT id, slug FROM categories`
    const categoryMap = {}
    categories.forEach(cat => {
      categoryMap[cat.slug] = cat.id
    })

    // Seed products
    const products = [
      {
        name: 'Wireless Headphones Pro',
        slug: 'wireless-headphones-pro',
        description: 'Premium wireless headphones with active noise cancellation and superior sound quality.',
        price: 199.99,
        original_price: 249.99,
        category_id: categoryMap['electronics'],
        image_url: '/wireless-headphones.png',
        stock_quantity: 50,
        is_featured: true,
        is_new: false,
        rating: 4.8,
        review_count: 124,
        specifications: JSON.stringify({
          'Driver Size': '40mm',
          'Frequency Response': '20Hz - 20kHz',
          'Battery Life': '30 hours',
          'Charging Time': '2 hours',
          'Weight': '250g'
        }),
        features: ['Active Noise Cancellation', '30-hour battery life', 'Quick charge technology', 'Premium materials', 'Wireless connectivity']
      },
      {
        name: 'Smart Watch Series 5',
        slug: 'smart-watch-series-5',
        description: 'Advanced fitness tracking and health monitoring smartwatch.',
        price: 299.99,
        category_id: categoryMap['electronics'],
        image_url: '/smartwatch-lifestyle.png',
        stock_quantity: 30,
        is_featured: true,
        is_new: false,
        rating: 4.6,
        review_count: 89,
        specifications: JSON.stringify({
          'Display': '1.4" AMOLED',
          'Battery Life': '7 days',
          'Water Resistance': '5ATM',
          'Connectivity': 'Bluetooth 5.0, WiFi',
          'Sensors': 'Heart Rate, GPS, Accelerometer'
        }),
        features: ['Heart rate monitoring', 'GPS tracking', 'Water resistant', 'Sleep tracking', 'Smartphone notifications']
      },
      // Add more products...
    ]

    for (const product of products) {
      await sql`
        INSERT INTO products (
          name, slug, description, price, original_price, category_id,
          image_url, stock_quantity, is_featured, is_new, rating, review_count,
          specifications, features
        ) VALUES (
          ${product.name}, ${product.slug}, ${product.description},
          ${product.price}, ${product.original_price}, ${product.category_id},
          ${product.image_url}, ${product.stock_quantity}, ${product.is_featured},
          ${product.is_new}, ${product.rating}, ${product.review_count},
          ${product.specifications}, ${product.features}
        ) ON CONFLICT (slug) DO NOTHING
      `
    }

    // Create admin user
    const bcrypt = require('bcryptjs')
    const adminPassword = await bcrypt.hash('admin123', 12)
    
    await sql`
      INSERT INTO users (email, password_hash, name, role)
      VALUES ('admin@shopsmart.com', ${adminPassword}, 'Admin User', 'admin')
      ON CONFLICT (email) DO NOTHING
    `

    console.log('Database seeding completed successfully!')
  } catch (error) {
    console.error('Database seeding error:', error)
    throw error
  }
}

seedDatabase()
