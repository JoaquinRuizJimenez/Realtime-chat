const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect('mongodb://mongodb:27017/chat_db');
        console.log(`Connected to MongoDB: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error while connecting with MongoDB (db.js): ${error}`);
        process.exit();
    }
};

module.exports = connectDB;