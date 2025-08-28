const mongoose = require('mongoose');

const env = require('dotenv')
const path = require('path');
env.config({path: path.join(__dirname, '../.env')});

const connectDB = async() => {
    try{
        await mongoose.connect(process.env.DATABASE_URL);
        console.log("Database connected successfully");
    } catch (error) {
        console.log("Database connection error");
    }

}



module.exports = { connectDB }; 