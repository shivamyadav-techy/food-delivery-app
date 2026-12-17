import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        console.log(
            "MONGODB_URI configured:",
            Boolean(process.env.MONGODB_URI)
        );

        await mongoose.connect(process.env.MONGODB_URI);

        console.log("DB Connected");
    } catch (error) {
        console.error("Database connection failed:", error);
        process.exit(1);
    }
};