const express = require("express");

const Ticket = require("../models/Ticket");

const analyzeTicket = require("../services/openaiService");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// CREATE TICKET
router.post("/", authMiddleware, async (req, res) => {

  try {

    const { subject, description, book } = req.body;

    // AI Analysis
    const aiResult = await analyzeTicket(
      subject,
      description
    );

    // Create ticket
    const ticket = await Ticket.create({
      author: req.user.id,
      book,
      subject,
      description,

      category: aiResult.category,

      priority: aiResult.priority,

      adminResponse: aiResult.draftResponse,
    });

    res.status(201).json(ticket);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
});


// GET MY TICKETS
router.get("/my-tickets", authMiddleware, async (req, res) => {

  try {

    const tickets = await Ticket.find({
      author: req.user.id,
    }).populate("book");

    res.json(tickets);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
});


// ADMIN - GET ALL TICKETS
router.get("/", authMiddleware, async (req, res) => {

  try {

    const tickets = await Ticket.find()
      .populate("author")
      .populate("book");

    res.json(tickets);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
});

module.exports = router;