const mongoose = require('mongoose')
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://admin:password@localhost:27017/user-management'

const dbConfig = async () => {
    try {
        const mongooseConnection = await mongoose.connect(MONGODB_URI, {
            authSource: 'admin'  // Important: specify auth database
        })
        console.log('MongoDB connected successfully')
        return mongooseConnection
    } catch (error) {
        console.error('MongoDB connection failed:', error.message)
        process.exit(1)
    }
}

module.exports = dbConfig

// Usage:
// dbConfig()