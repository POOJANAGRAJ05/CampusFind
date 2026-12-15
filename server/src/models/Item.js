const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        default: "",
        trim: true,
    },
    category: {
        type: String,
        required: true,
        trim: true,
    },
    location: {
        type: String,
        required: true,
        trim: true,
    },
    type: {
        type: String,
        enum: ["Lost", "Found"],
        required: true,
    },
    status: {
        type: String,
        enum: ["Active", "Returned"],
        default: "Active",
    },
    image: {
        type: String,
        default: "",
    },
}, { timestamps: true });

module.exports = mongoose.model("Item", itemSchema);