import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { MessageRouter } from "./routes/message.route.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:5173",
      "http://localhost:5174",
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  })
);
app.use(express.json());

app.use("/api", MessageRouter);

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on: http://localhost:${PORT}`);
});
