const mongoose = require('mongoose')

const connectDb= async()=>{
    
    try{
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URL is not configured");
        }
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to DB")
    }
    catch(err){
        console.error("Failed to connect with MongoDB:", err);
        throw err;
    }
}

module.exports = connectDb;