const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema(
  {
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
    },

    subject: String,

    description: String,

    category: {
      type: String,
      default: "General Inquiry",
    },

    priority: {
      type: String,
      default: "Medium",
    },

    status: {
      type: String,
      enum: ["Open", "In Progress", "Resolved", "Closed"],
      default: "Open",
    },

    adminResponse: String,

    internalNotes: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Ticket", ticketSchema);