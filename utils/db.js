import mongoose from "mongoose";

const connectDb = async () => {
    try {
        const URI = process.env.MONGODB_URI;
        
        if (!URI) {
            throw new Error("MONGODB_URI is not defined in environment variables");
        }
        await mongoose.connect(URI); 
        console.log("connection successful to DB");       
    } catch (error) {
        console.error("database connection failed:", error.message);
        console.error("Full error:", error);
        process.exit(0);
    }
};

export default connectDb;