import mongoose from "mongoose";

const MONGO_URI = "mongodb://localhost:27017/";
// "gigflow" tumhara database name hai

export const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("MongoDB Connected");
    } catch (err) {
        console.log("DB Error:", err.message);
        process.exit(1);
    }
};
