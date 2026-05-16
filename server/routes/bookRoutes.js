const express = require("express");

const Book = require("../models/Book");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// GET ALL BOOKS OF LOGGED-IN AUTHOR
router.get("/my-books", authMiddleware, async (req, res) => {
  try {

    const books = await Book.find({
      author: req.user.id,
    });

    res.json(books);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
});

module.exports = router;