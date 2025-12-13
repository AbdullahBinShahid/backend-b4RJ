
// import 'package:sisdji' as ansn

const express = require("express"); // import express
const mongoose = require("mongoose");
const User = require("./model/user");
const app = express(); // create app by express

// // JSON Parse middleware
app.use(express.json());
const uri =
  "mongodb+srv://kasoyik627_db_user:L9tbjSmzONQnOXk7@cluster0.ihb5pr4.mongodb.net/?appName=Cluster0";
mongoose
  .connect(uri)
  .then(() => console.log("MongoDB Connected Successfully.."))
  .catch((err) => console.log(err));

const users = [];

// Route
// GET BY ID

// User
app.get("/users/:id", async (req, res) => {
  const selectedUser = await User.findOne({ _id: req.params.id });
  res.send(selectedUser);
});
// POST
app.post("/users", async (req, res) => {
  const abc = User(req.body);
  const userRecord = await User.create(abc);
  res.send({
    code: 200,
    userRecord,
    message: "record created successfully",
  });
});
// PUT == UPDATE
app.put("/users/:id", async (req, res) => {
  const user = User(req.body);
  const updatedUser = await User.findOneAndUpdate({ _id: req.params.id }, user);
  res.send(updatedUser);
});
// DELETE
app.delete("/users/:id", async (req, res) => {
  const selectedUser = await User.findOneAndDelete({ _id: req.params.id });
  res.send({});
});
// GET
app.use("/users", async (req, res) => {
  const usersList = await User.find({});
  res.send(usersList);
});




// 
// products
app.get("/users/:id", async (req, res) => {
  const selectedUser = await User.findOne({ _id: req.params.id });
  res.send(selectedUser);
});
// POST
app.post("/users", async (req, res) => {
  const abc = User(req.body);
  const userRecord = await User.create(abc);
  res.send({
    code: 200,
    userRecord,
    message: "record created successfully",
  });
});
// PUT == UPDATE
app.put("/users/:id", async (req, res) => {
  const user = User(req.body);
  const updatedUser = await User.findOneAndUpdate({ _id: req.params.id }, user);
  res.send(updatedUser);
});
// DELETE
app.delete("/users/:id", async (req, res) => {
  const selectedUser = await User.findOneAndDelete({ _id: req.params.id });
  res.send({});
});
// GET
app.use("/users", async (req, res) => {
  const usersList = await User.find({});
  res.send(usersList);
});
app.use("/", (req, res) => {
  res.send("Hello World");
});

const port = 3000;
app.listen(port, () => {
  // create server & listen port
  console.log(`Server is running on port ${port}`);
});
