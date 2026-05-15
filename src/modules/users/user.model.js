1  import mongoose from "mongoose";
2  
3  const userSchema = new mongoose.Schema(
4    {
5      username: { type: String, required: true, trim: true },
6      role: { type: String, enum: ["user", "admin"], default: "user" },
7      email: { type: String, required: true, unique: true, lowercase: true },
8      password: { type: String, required: true, minlength: 8, select: false },
9    },
10   { timestamps: true },
11 );
12  export const User = mongoose.model("User", userSchema);
