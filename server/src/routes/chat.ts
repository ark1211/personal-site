import { Router } from "express";
import { z } from "zod";
import { askClaude } from "../llm/client.js";

export const chatRouter = Router();

const ChatBody = z.object({
  message: z.string().min(1),
});

chatRouter.post("/", async (req, res) => {
  const parsed = ChatBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }
  const reply = await askClaude(parsed.data.message);
  res.json({ reply });
});
