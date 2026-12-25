import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("MONGODB_URI is not set. Copy .env.example to .env.local and fill it in.");
}

// Next.js re-evaluates modules on hot reload. Keeping the client on globalThis
// in development stops every reload from opening a new connection pool.
const globalForMongo = globalThis;

export const client = globalForMongo._mongoClient ?? new MongoClient(uri);

if (process.env.NODE_ENV !== "production") {
  globalForMongo._mongoClient = client;
}

// With MONGODB_DB unset, the database named in the URI is used.
// This is the synchronous handle that Better Auth's adapter needs.
export const db = client.db(process.env.MONGODB_DB || undefined);

// Use this in routes and server code. connect() does nothing when already
// connected, and it recovers the client if an earlier connection attempt failed
// (without it, the driver keeps throwing MongoTopologyClosedError until restart).
export async function getDb() {
  await client.connect();
  return db;
}
