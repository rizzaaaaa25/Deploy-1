// server.js

const express = require("express");
const app = express();
const PORT = 3000;

// Middleware to parse JSON request body
app.use(express.json());

// Dummy student data
let students = [
  { id: 1, name: "Alice", age: 20 },
  { id: 2, name: "Bob", age: 22 },
  { id: 3, name: "Charlie", age: 19 }
];

// ✅ Route to test if API works
app.get("/", (req, res) => {
  res.send("Welcome to Kalvium API 🚀");
});

// ✅ GET all students
app.get("/api/students", (req, res) => {
  res.json(students);
});

// ✅ GET a single student by ID
app.get("/api/students/:id", (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));
  if (!student) return res.status(404).json({ message: "Student not found" });
  res.json(student);
});

// ✅ POST add a new student
app.post("/api/students", (req, res) => {
  const { name, age } = req.body;
  if (!name || !age) return res.status(400).json({ message: "Name and age required" });

  const newStudent = {
    id: students.length + 1,
    name,
    age
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

// ✅ PUT update a student
app.put("/api/students/:id", (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));
  if (!student) return res.status(404).json({ message: "Student not found" });

  const { name, age } = req.body;
  if (name) student.name = name;
  if (age) student.age = age;

  res.json(student);
});

// ✅ DELETE a student
app.delete("/api/students/:id", (req, res) => {
  const studentIndex = students.findIndex(s => s.id === parseInt(req.params.id));
  if (studentIndex === -1) return res.status(404).json({ message: "Student not found" });

  const deleted = students.splice(studentIndex, 1);
  res.json(deleted[0]);
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
