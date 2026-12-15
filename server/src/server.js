const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();

const { createApp } = require("./app");
const { connectDB } = require("./config/database");

const PORT = process.env.PORT || 5000;

const startServer = async() => {
    const app = createApp();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });

    try {
        await connectDB();
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
    }
};

startServer().catch((error) => {
    console.error("Server failed to start:", error);
    process.exit(1);
});