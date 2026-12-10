import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://sy97936121_db_user:GqZpOV1muP0ebvWE@cluster0.pvqjcmr.mongodb.net/food-del').then(() => console.log("DB Connected"));
}