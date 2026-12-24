import express from "express";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.get("/", (req, res) => {
  res.json({ status: "ok" });
});


const server = app.listen(8000, () => {
  console.log("Server running on port 3000");
});

server.on("error", (err) => {
  console.error("Server error:", err);
});

process.on("exit", (code) => {
  console.log("Process exited with code:", code);
});
