import { MongoClient, Db } from "mongodb";

let client: MongoClient;
let db: Db;

export async function connectToMongoDB(): Promise<Db> {
  if (db) {
    return db;
  }

  let uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not set");
  }

  // Add required connection parameters if not present
  if (!uri.includes('retryWrites')) {
    uri += uri.includes('?') ? '&' : '?';
    uri += 'retryWrites=true&w=majority&tlsAllowInvalidCertificates=true';
  }

  try {
    client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 10000,
    });
    await client.connect();
    db = client.db("safepace");
    
    console.log("Connected to MongoDB Atlas");
    return db;
  } catch (error: any) {
    console.error("MongoDB connection error:", error.message);
    console.error("\nPlease check your MongoDB Atlas settings:");
    console.error("1. Go to Network Access in MongoDB Atlas");
    console.error("2. Add IP Address: 0.0.0.0/0 (Allow access from anywhere)");
    console.error("3. Make sure your connection string is correct");
    throw error;
  }
}

export function getDB(): Db {
  if (!db) {
    throw new Error("Database not initialized. Call connectToMongoDB first.");
  }
  return db;
}

export async function closeConnection() {
  if (client) {
    await client.close();
  }
}
