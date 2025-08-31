const express = require("express");
const app = new express();
const router = require("./src/route/api");

// For Json formate
const bodyParser = require("body-parser");
app.use(bodyParser.json()); 

// For cors policy
const cors = require("cors");
app.use(cors());

// api in-point
app.use("/api/v1", router);

module.exports = app;
