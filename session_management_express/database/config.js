const mongoose = require('mongoose')
require('dotenv').config();

const dbConnection = async () => {
    try {
        const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/session_management';
        
        console.log('🔄 Connecting to MongoDB...');
        console.log('📌 URI:', mongoURI);
        
        await mongoose.connect(mongoURI);
        
        console.log('✅ Database connected successfully');

    } catch (error) {
        console.log(error);
        throw new Error('Error when initializing the database');
    }
}

module.exports = {
    dbConnection
}