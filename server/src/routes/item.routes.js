const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");

const {
    createItem,
    getItems,
    getItemById,
    updateItem,
    deleteItem,
} = require("../controllers/item.controller");

router.route("/")
    .get(getItems)
    .post(upload.single("image"), createItem);

router.route("/:id")
    .get(getItemById)
    .patch(updateItem)
    .delete(deleteItem);

module.exports = router;