const express = require("express");
const app = express();

// ✅ Use PORT provided by hosting platform (Render)
const PORT = process.env.PORT || 2900;

// 🔹 Student data (hard-coded)
const students = [
  { id: 1, name: "Areef", dept: "AIML", place: "Chennai" },
  { id: 2, name: "Jeevan Prasad", dept: "AIDS", place: "Tirupati" },
  { id: 3, name: "Prakash", dept: "IT", place: "Tambaram" },
  { id: 4, name: "Afreen", dept: "AIML", place: "Tirupati" },
  { id: 5, name: "Brindha", dept: "AIML", place: "Tirupati" }
];

// ✅ API route
app.get("/students", (req, res) => {
  res.status(200).json(students);
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
