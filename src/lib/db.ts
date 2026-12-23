import mongoose from "mongoose";

const globalForMongoose = globalThis as unknown as { mongoosePromise?: Promise<typeof mongoose> };

export function mongoUri() {
  return process.env.MONGODB_URI?.trim() || "";
}

export async function connectDb() {
  const uri = mongoUri();
  if (!uri) throw new Error("MONGODB_URI is not set");
  if (mongoose.connection.readyState === 1) return mongoose;
  if (!globalForMongoose.mongoosePromise) {
    globalForMongoose.mongoosePromise = mongoose.connect(uri, { serverSelectionTimeoutMS: 4000 });
  }
  try {
    return await globalForMongoose.mongoosePromise;
  } catch (error) {
    globalForMongoose.mongoosePromise = undefined;
    throw error;
  }
}
