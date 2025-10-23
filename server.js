import express from "express";
const app = express();

app.use(express.json());

app.post("/quote", (req, res) => {
  // Example: simple dummy quote based on condition
  const { condition } = req.body;
  const prices = {
    new: 1000,
    excellent: 800,
    good: 600,
    fair: 400,
    poor: 200,
  };

  const quote = prices[condition?.toLowerCase()] || 0;

  res.json({ quote });
});

app.post("/quote", (req, res) => {
  res.json({ message: "✅ Server running!", data: req.body });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Running on port ${PORT}`));
