// scripts/seed.js
// Simple MongoDB seed script example
require('dotenv').config();
const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);

async function seed() {
  try {
    await client.connect();
    const db = client.db();
    // Example: Insert sample products
    await db.collection('products').insertMany([
      { name: 'Sample Product 1', price: 10 },
      { name: 'Sample Product 2', price: 20 }
    ]);
    console.log('Database seeded!');
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

seed();
