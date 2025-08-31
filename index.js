const app = require("./app");
const DatabaseConnection = require("./src/database/Database");

// Mongodb Database connection
DatabaseConnection();

app.listen(5000, function () {
  console.log("Task app running");
});
