const Result = require("./models/Result");
const Question = require("./models/Question");
const User = require("./models/User");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Test Route
app.get("/", (req, res) => {
  res.send("Server is running");
});

// Register API
app.post("/register", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.send("User registered");
  } catch (err) {
    res.send("Error");
  }
});

// Login API
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) return res.send("User not found");
  if (user.password !== password) return res.send("Wrong password");

  res.send("Login successful");
});

// Add Question API
app.post("/add-question", async (req, res) => {
  try {
    const q = new Question(req.body);
    await q.save();
    res.send("Question added");
  } catch (err) {
    res.send("Error adding question");
  }
});

// Start Server
const PORT = 3000;

app.get("/questions", async (req, res) => {
  try {
    const questions = await Question.find();
    res.json(questions);
  } catch (err) {
    res.send("Error fetching questions");
  }
});

app.post("/submit", async (req, res) => {
  try {
    const { userId, answers } = req.body;

    const questions = await Question.find();

    let score = 0;

    questions.forEach((q, index) => {
      if (q.correctAnswer === answers[index]) {
        score++;
      }
    });

    const result = new Result({
      userId,
      score,
      date: new Date()
    });

    await result.save();

    res.json({ score });
  } catch (err) {
    res.send("Error submitting quiz");
  }
});

app.get("/leaderboard", async (req, res) => {
  try {
    const results = await Result.find().sort({ score: -1 }).limit(5);
    res.json(results);
  } catch (err) {
    res.send("Error fetching leaderboard");
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});