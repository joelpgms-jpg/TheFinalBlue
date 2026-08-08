import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!;
if (!MONGODB_URI) throw new Error("Please define MONGODB_URI in .env");

declare global {
  // eslint-disable-next-line no-var
  var mongooseGlobal: { conn?: typeof mongoose | null; promise?: Promise<typeof mongoose> | null };
}

const mongooseGlobal = global as any;

export async function connectToDatabase() {
  if (mongoose.connection.readyState >= 1) {
    return mongoose;
  }
  if (!mongooseGlobal.promise) {
    mongooseGlobal.promise = mongoose.connect(MONGODB_URI).then((m) => m);
  }
  await mongooseGlobal.promise;
  return mongoose;
}