const express = require("express");
const router = express.Router();
const Student = require("../models/Register");
const user = require("../models/Login");
router.post("/register", async (req,res) =>{
    const student = new Student(req.body);
    await student.save();
    res.send(student);
});

//READ
router.get("/register", async (req, res)=> {
    const students = await Student.find();
    res.send(students);
});

// CREATE - Insert single student
router.post("/register", async (req, res) => {
    const student = new Student(req.body);
    await student.save();
    res.send(student);
});

module.exports = router;