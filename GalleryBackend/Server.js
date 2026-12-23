import express from "express";
import cors from "cors";

const app = express();

// Allow requests from your Vite frontend
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
app.use((req, res, next) => {
  setTimeout(() => {
    next();
  }, 3000);
});
app.get("/", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
