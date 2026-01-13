const express = require("express");
const mongoose = require("mongoose");

const EmployeeModel = require("./models/employee");

const app = express();
const cors = require("cors");
app.use(cors());
app.use(express.json());

// Connect MongoDB (fixed for Mongoose v7+)
mongoose
  .connect("mongodb://127.0.0.1:27017/employee")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

// REGISTER API
app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await EmployeeModel.findOne({ email });
    if (existingUser) {
      return res.json({ status: "error", message: "Email already registered" });
    }

    const employee = await EmployeeModel.create({ name, email, password });
    res.json({ status: "success", employee });
  } catch (err) {
    res.json({ status: "error", message: err.message });
  }
});

// LOGIN API
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await EmployeeModel.findOne({ email, password });
    if (user) {
      res.json({ status: "success", user });
    } else {
      res.json({ status: "error", message: "Invalid credentials" });
    }
  } catch (err) {
    res.json({ status: "error", message: err.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
