const express = require("express");
const app = express();
const multer = require("multer");
const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcrypt");
const Collection = require("./config");
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");


app.get("/", (req, res) => {
  res.render("Login");
});

app.get("/signup", (req, res) => {
  res.render("signup");
});

app.post("/signup", async (req, res) => {
  const data = {
    name: req.body.username,
    password: req.body.password,
  };

  const existingUser = await Collection.findOne({ name: data.name });
  if (existingUser) {
    res.send("User already exists");
  } else {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(data.password, saltRounds);
    data.password = hashedPassword;

    const userdata = await Collection.insertMany(data);
    console.log(userdata);
    res.send("User registered successfully");
  }
});

app.post("/Login", async (req, res) => {
  try {
    const check = await Collection.findOne({ name: req.body.username });

    if (!check) {
      return res.send("User not found");
    }

    const isPasswordMatch = await bcrypt.compare(
      req.body.password,
      check.password
    );

    if (isPasswordMatch) {
      res.render("Home");
    } else {
      res.send("Wrong password");
    }
  } catch (error) {
    console.error(error);
    res.send("An error occurred");
  }
});

app.listen(1000, function () {
  console.log("hello jenil....");
});
