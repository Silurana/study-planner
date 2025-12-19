const express = require("express");
const cors = require("cors");
const sequelize = require("./database");
const Subject = require("./models/Subject");
const Task = require("./models/Task");

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Relationships
Subject.hasMany(Task);
Task.belongsTo(Subject);

// Routes
app.get("/", (req, res) => {
  res.send("Study Planner API is running");
});

// --- Subject Routes ---
app.get("/api/subjects", async (req, res) => {
  try {
    const subjects = await Subject.findAll();
    res.json(subjects);
  } catch (err) {
    console.error("Error fetching subjects:", err);
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/subjects", async (req, res) => {
  try {
    console.log("Adding subject:", req.body);
    const subject = await Subject.create(req.body);
    res.json(subject);
  } catch (err) {
    console.error("Error creating subject:", err);
    res.status(500).json({ error: err.message });
  }
});

app.put("/api/subjects/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await Subject.update(req.body, { where: { id } });
    const updated = await Subject.findByPk(id);
    res.json(updated);
  } catch (err) {
    console.error("Error updating subject:", err);
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/subjects/:id", async (req, res) => {
  try {
    await Subject.destroy({ where: { id: req.params.id } });
    res.json({ message: "Subject deleted" });
  } catch (err) {
    console.error("Error deleting subject:", err);
    res.status(500).json({ error: err.message });
  }
});

// --- Task Routes ---
app.get("/api/tasks", async (req, res) => {
  try {
    const tasks = await Task.findAll({ include: Subject });
    res.json(tasks);
  } catch (err) {
    console.error("Error fetching tasks:", err);
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/tasks", async (req, res) => {
  try {
    console.log("Adding task:", req.body);
    const task = await Task.create(req.body);
    res.json(task);
  } catch (err) {
    console.error("Error creating task:", err);
    res.status(500).json({ error: err.message });
  }
});

app.put("/api/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await Task.update(req.body, { where: { id } });
    const updated = await Task.findByPk(id);
    res.json(updated);
  } catch (err) {
    console.error("Error updating task:", err);
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/tasks/:id", async (req, res) => {
  try {
    await Task.destroy({ where: { id: req.params.id } });
    res.json({ message: "Task deleted" });
  } catch (err) {
    console.error("Error deleting task:", err);
    res.status(500).json({ error: err.message });
  }
});

// Sync DB and Start Server
sequelize.sync({ alter: true }).then(() => {
  console.log("Database synced with alter:true");
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
