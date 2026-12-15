const Item = require("../models/Item");

// Create item

exports.createItem = async(req, res, next) => {
    try {
        const itemData = {
            ...req.body,
            image: req.file ? `/uploads/${req.file.filename}` : "",
        };

        const item = await Item.create(itemData);

        res.status(201).json({
            success: true,
            item,
        });
    } catch (error) {
        next(error);
    }
};


// Get all items
exports.getItems = async(req, res, next) => {
    try {
        const items = await Item.find().sort({ createdAt: -1 });

        res.json({
            success: true,
            count: items.length,
            items,
        });
    } catch (error) {
        next(error);
    }
};

// Get single item
exports.getItemById = async(req, res, next) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "Item not found",
            });
        }

        res.json({ success: true, item });
    } catch (error) {
        next(error);
    }
};

// Update item status
exports.updateItem = async(req, res, next) => {
    try {
        const item = await Item.findByIdAndUpdate(
            req.params.id,
            req.body, { new: true, runValidators: true }
        );

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "Item not found",
            });
        }

        res.json({ success: true, item });
    } catch (error) {
        next(error);
    }
};

// Delete item
exports.deleteItem = async(req, res, next) => {
    try {
        const item = await Item.findByIdAndDelete(req.params.id);

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "Item not found",
            });
        }

        res.json({
            success: true,
            message: "Item deleted successfully",
        });
    } catch (error) {
        next(error);
    }
};