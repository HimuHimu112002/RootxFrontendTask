const mongoose = require("mongoose");

function DatabaseConnection() {
  mongoose
    .connect(
      `mongodb+srv://RootxTask:3bG0UTCHugjd7AUs@cluster0.o72kxch.mongodb.net/RootxTask?retryWrites=true&w=majority`
    )
    .then(() => {
      console.log("Database Connection Complete");
    })
    .catch((error) => {
      console.error("Error connecting to MongoDB:", error.message);
    });
}
module.exports = DatabaseConnection;
