import "dotenv/config";
import mongoose from "mongoose";

console.log("Testing MongoDB connection...");

try {
  await mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 15000,
  });

  console.log("MONGOOSE CONNECTED SUCCESSFULLY");
  console.log("Database:", mongoose.connection.name);

  await mongoose.disconnect();
  process.exit(0);

} catch (error) {
  console.error("MONGOOSE CONNECTION FAILED");
  console.error("Name:", error.name);
  console.error("Message:", error.message);
  console.error("Cause:", error.cause);

  process.exit(1);
}