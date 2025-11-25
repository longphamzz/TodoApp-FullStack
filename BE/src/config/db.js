import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(
           process.env.MONGODB_CONNECTIONSTRING
        );

        console.log("connect success")
    } catch (error) {
        

        console.error("connect error", error)
        process.exit(1);
    }
}