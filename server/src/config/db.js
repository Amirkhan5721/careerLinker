const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        const connect = await mongoose.connect(process.env.MONGO_URI);

        console.log(`MOngoDB connected: ${connect.connection.host}`);
    } catch (error) {
        console.error(`Database connection fieled: ${error.message}`);
        process.exit(1);
    }
}

module.exports = connectDB; 