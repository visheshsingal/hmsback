import mongoose from "mongoose";

const connectDB = async () => {

    mongoose.connection.on('connected', () => console.log("Database Connected"))
    await mongoose.connect("mongodb+srv://vishesh:vishesh@cluster0.zrp7ks6.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
}

export default connectDB