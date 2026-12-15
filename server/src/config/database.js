const mongoose = require('mongoose');

const connectDB = async() => {
    const uri = process.env.MONGO_URI;

    if (!uri) {
        throw new Error('MONGO_URI is not defined. Check your .env file.');
    }

    try {
        await mongoose.connect(uri, {
            family: 4,
            serverSelectionTimeoutMS: 10000
        });

        console.log('MongoDB connected successfully');

    } catch (error) {
        console.error('Connection error:', error.message);

        const servers = (error.reason && error.reason.servers) || new Map();

        for (const [address, server] of servers) {
            console.log('\nServer:', address);
            console.log('State:', server.type);
            console.log('Error:', server.error);
        }

        throw error;
    }
};

module.exports = { connectDB };