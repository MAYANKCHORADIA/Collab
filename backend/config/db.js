const mongoose = require('mongoose');
const { use } = require('react');

const connectDB = async ()=>{
    const uri = process.env.MONGO_URI;
    try {
        await mongoose.connect(uri, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('MongoDB connected');
    } catch (err) {
        console.error(err.message);
        process.exit(1);
    }
};

module.exports = connectDB;