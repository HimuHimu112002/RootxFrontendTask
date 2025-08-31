const mongoose = require("mongoose");
const TaskShema = mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
  },
  { timestamps: false, versionKey: false }
);
const TaskModel = mongoose.model("task", TaskShema);
module.exports = TaskModel;
