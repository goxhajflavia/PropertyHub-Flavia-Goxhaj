const { protect } = require("../middleware/authMiddleware");
const express = require("express");
const router = express.Router();

const {
  getProperties,
  createProperty,
  getPropertyById,
  updateProperty,
  deleteProperty,
} = require("../controllers/propertyController");

// GET all properties
router.get("/", getProperties);

// GET property by id
router.get("/:id", getPropertyById);

// POST property
router.post("/", protect, createProperty);

// PUT property
router.put("/:id", updateProperty);

// DELETE property
router.delete("/:id", deleteProperty);

module.exports = router;