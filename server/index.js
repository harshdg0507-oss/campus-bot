const express = require("express");
const cors = require("cors");
const collegeData = require("./collegeData");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/chat", (req, res) => {
  const message = req.body.message.toLowerCase();
  let reply = "I'm not sure about that 🤔. Try asking about exams, events, departments, library, hostel or timings.";

  if (message.includes("exam")) {
    reply = collegeData.exams;
  } 
  else if (message.includes("event")) {
    reply = collegeData.events;
  } 
  else if (message.includes("cse")) {
    reply = collegeData.departments.cse;
  }
  else if (message.includes("ece")) {
    reply = collegeData.departments.ece;
  }
  else if (message.includes("mechanical")) {
    reply = collegeData.departments.mech;
  }
  else if (message.includes("library")) {
    reply = collegeData.library;
  }
  else if (message.includes("hostel")) {
    reply = collegeData.hostel;
  }
  else if (message.includes("timing")) {
    reply = collegeData.timings;
  }

  res.json({ reply });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});