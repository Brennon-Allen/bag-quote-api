import express from "express";
const app = express();

app.use(express.json());

app.post("/quote", (req, res) => {
  res.json({ message: "✅ Server running!", data: req.body });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Running on port ${PORT}`));
