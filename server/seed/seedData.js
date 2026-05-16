const mongoose = require("mongoose");
const fs = require("fs");
const bcrypt = require("bcryptjs");

require("dotenv").config();

const User = require("../models/User");
const Book = require("../models/Book");

mongoose.connect(process.env.MONGO_URI);

const seedData = async () => {
  try {
    // Read JSON file
    const rawData = fs.readFileSync("./seed/data.json");

    const data = JSON.parse(rawData);

    // Delete old data
    await User.deleteMany();
    await Book.deleteMany();

    console.log("Old data deleted");

    // Loop through authors
    for (const authorData of data.authors) {

      // Create author
      const user = await User.create({
        name: authorData.name,
        email: authorData.email,
        password: await bcrypt.hash("123456", 10),
        role: "author",
      });

      console.log("Author created:", user.name);

      // Add books
      for (const bookData of authorData.books) {

        await Book.create({
          ...bookData,
          author: user._id,
        });

        console.log("Book added:", bookData.title);
      }
    }

    console.log("Database Seeded Successfully");

    process.exit();

  } catch (error) {
    console.log(error);
  }
};

seedData();