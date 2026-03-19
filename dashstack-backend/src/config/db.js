const { MongoClient } = require('mongodb');

let db;

async function connectDB() {
  const client = new MongoClient(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 5000,
    connectTimeoutMS: 10000,
  });

  await client.connect();
  db = client.db(process.env.DB_NAME);
  console.log('Connecté à MongoDB Atlas');
  return db;
}

function getDB() {
  if (!db) throw new Error('Base de données non connectée');
  return db;
}

module.exports = connectDB;
module.exports.getDB = getDB;