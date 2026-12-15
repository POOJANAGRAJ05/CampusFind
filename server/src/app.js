const path = require("path");
const express = require("express");
const cors = require("cors");

const healthRoutes = require("./routes/health.routes");
const itemRoutes = require("./routes/item.routes");

const {
    notFoundHandler,
    errorHandler,
} = require("./middleware/errorHandler");

const createApp = () => {
    const app = express();

    app.use(cors());
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    app.use(
        "/uploads",
        express.static(path.join(__dirname, "../uploads"))
    );

    app.use("/api/health", healthRoutes);
    app.use("/api/items", itemRoutes);

    app.use(notFoundHandler);
    app.use(errorHandler);

    return app;
};

module.exports = { createApp };