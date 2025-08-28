  const express = require("express");
const mongoose = require("mongoose");
const app = express();
app.use(express.json()); 
const path = require("path");
const {connectDB} = require("./config/connectDB");

const env = require('dotenv')
env.config();
  

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));


connectDB();
mongoose.connection.once('connected', () => {
    app.listen(process.env.PORT, () => {
      console.log(`Server is running on 3000............`);
    });
  });

  mongoose.connection.on('error', (err) => {
    console.log(`MongoDB connection error: ${err}`);
  });
  module.exports = { app };

