// Import dependencies
const express = require("express");
const cors = require("cors");

// Create app
const app = express();
app.use(cors());
app.use(express.json());

// In-memory task list
let tasks = [
  { id: 1, text: "Buy groceries", done: false },
  { id: 2, text: "Finish coding challenge", done: true }
];

// GET all tasks
app.get("/tasks", (req, res) => res.json(tasks));

// POST add new task
app.post("/tasks", (req, res) => {
  const newTask = { id: Date.now(), text: req.body.text, done: false };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// PATCH toggle done
app.patch("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);
  if (!task) return res.status(404).json({ error: "Task not found" });
  task.done = !task.done;
  res.json(task);
});

// DELETE remove task
app.delete("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  tasks = tasks.filter(t => t.id !== id);
  res.status(204).end();
});

// Start server
app.listen(5000, () => console.log("✅ Task Tracker backend running on http://localhost:5000"));
