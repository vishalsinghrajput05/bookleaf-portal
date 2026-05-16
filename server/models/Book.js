const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  book_id: String,
  title: String,
  isbn: String,
  genre: String,
  publication_date: String,
  status: String,
  mrp: Number,

  author_royalty_per_copy: Number,

  total_copies_sold: Number,
  total_royalty_earned: Number,
  royalty_paid: Number,
  royalty_pending: Number,

  last_royalty_payout_date: String,

  print_partner: String,

  available_on: [String],

  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});

module.exports = mongoose.model("Book", bookSchema);