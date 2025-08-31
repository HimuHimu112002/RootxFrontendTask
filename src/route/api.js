const express = require("express");
const router = express.Router();

const {
  taskCreat,
  getAllTask,
  updateTask,
  deleteTask,
} = require("../controller/taskController");

// =========== task Api endpoint ==============
router.post("/createTask", taskCreat);
router.get("/getTask", getAllTask);
router.post("/updateTask", updateTask);
router.post("/deleteTask", deleteTask);

module.exports = router;
