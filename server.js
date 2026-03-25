const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const studentRoutes = require("./routes/studentRoutes");
const User = require("./models/User");
const app = express();
app.use(express.json());
app.use(cors());

//MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/6csn1")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

//Routes
app.use("/api", studentRoutes);

// REGISTER API
app.post("/api/register", async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: "Username and password are required" });
        }


        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }


        const newUser = new User({
            username,
            password
        });

        await newUser.save();
        res.status(201).json({ message: "User registered successfully", user: newUser });
    } catch (error) {
        res.status(500).json({ message: "Error registering user", error: error.message });
    }
});

// LOGIN API
app.post("/api/login", async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: "Username and password are required" });
        }


        const user = await User.findOne({ username });
        if (!user) {
            return res.status(401).json({ message: "Invalid username or password" });
        }

        if (user.password !== password) {
            return res.status(401).json({ message: "Invalid username or password" });
        }

        res.status(200).json({ message: "Login successful", user: { username: user.username, id: user._id } });
    } catch (error) {
        res.status(500).json({ message: "Error logging in", error: error.message });
    }
});

app.listen(5000, () =>
{
    console.log("Server running on port 5000");
});