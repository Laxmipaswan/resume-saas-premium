const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/resume", (req, res) => {
  const { skills, jobDescription } = req.body;

  const skillList = skills.toLowerCase().split(",");
  const jd = jobDescription.toLowerCase();

  let matchCount = 0;

  skillList.forEach(skill => {
    if (jd.includes(skill.trim())) {
      matchCount++;
    }
  });

  const score = Math.round((matchCount / skillList.length) * 100);

  res.json({ score });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});