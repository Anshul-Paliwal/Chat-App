// This code build connection with database to do operations with db.

const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log("MongoDB Connected");
    
    }catch (err) {
        console.error("MongoDB is not connected");
        process.exit(1);
    }
};

module.exports = connectDB;