import "dotenv/config";
import express from "express";
import { connectDB } from "./db/connect.js";
import { healthRouter } from "./routes/health.js";
import { chatRouter } from "./routes/chat.js";

const app = express();
const PORT = process.env.PORT ?? 3001;

app.use(express.json());
app.use("/health", healthRouter);
app.use("/chat", chatRouter);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
