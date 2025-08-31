const express = require("express");
const TaskModel = require("../model/taskModel");

// creat a task
async function taskCreat(req, res) {
  try {
    const { title } = req.body;

    if (!title) {
      res.send({ error: "Please Enter Your task" });
    } else {
      let task = new TaskModel({
        title,
      });
      task.save();
      res.send({ status: "success", message: "Task Created success" });
    }
  } catch (e) {
    res.send({ status: "fail", error: e.toString() });
  }
}

// Get all task
async function getAllTask(req, res) {
  try {
    let data = await TaskModel.find({});
    res.send({ status: "success", message: "success", data: data });
  } catch (e) {
    res.send({ status: "fail", error: e.toString() });
  }
}

// Update task
async function updateTask(req, res) {
  try {
    let _id = req.body.id;
    let reqBody = req.body;
    let data = await TaskModel.updateOne({ _id: _id }, { $set: reqBody });
    res.send({ status: "success", message: "Task update Success", data: data });
  } catch (e) {
    res.send({
      status: "fail",
      message: "Something Went Wrong",
      error: e.toString(),
    });
  }
}

// Delete task

async function deleteTask(req, res) {
  try {
    let deletTask = req.body.id;
    let result = await TaskModel.findByIdAndDelete(deletTask);
    res.send({
      status: "success",
      message: "Task Deleted Success",
      data: result,
    });
  } catch (e) {
    res.send({
      status: "fail",
      message: "Something Went Wrong",
      error: e.toString(),
    });
  }
}
module.exports = { taskCreat, getAllTask, updateTask, deleteTask };
