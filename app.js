const express = require("express");
const app = express();
const PORT = 2900;

// 🔹 Student data HARD-CODED in code
const students = [
  {
    id: 1,
    name: "Areef",
    dept: "AIML",
    place: "Chennai"
  },
  {
    id: 2,
    name: "Jeevan Prasad",
    dept: "AIDS",
    place: "Tirupati"
  },
  {
    id: 3,
    name: "Prakash",
    dept: "IT",
    place: "Tambaram"
  },
  {
    id: 4,
    name: "Afreen",
    dept: "AIML",
    place: "Tirupati"
  },
  {
    id: 5,
    name: "Brindha",
    dept: "AIML",
    place: "Tirupati"
  }
];

// ✅ GET all students (returns ALL 5)
app.get("/students", (req, res) => {
  res.status(200).json(students);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
