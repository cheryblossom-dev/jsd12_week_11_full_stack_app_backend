import mongoose from "mongoose";
//ติดตั้งให้เป็น async function เพื่อให้สามารถรอการเชื่อมต่อฐานข้อมูลได้
export async function connectDB() {
  //การดึงที่อยู่ฐานข้อมูล
  const uri = process.env.MONGODB_URI;

  try {
    //เรียก mongoose มา คือการเชื่อมต่อฐานข้อมูล
    await mongoose.connect(uri, { dbName: "jsd12-express-app" });
    console.log("MongoDB Connected ");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1);
    throw error;
  }
}
