import express from "express";
import { database } from "./data.ts";
import { feedbackObjectSchema } from "shared";

export const app = express();
app.use(express.json());

app.get("/api/feedback", (_, res) => {
  res.status(200).json({
    success: true,
    message: database,
  });
});

app.post("/api/feedback", (req, res) => {
  const parsed = feedbackObjectSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({
      success: false,
      message: parsed.error.issues[0]?.message ?? "An unexpected error occurred",
    });

    return;
  }

  const newItem = {
    id: database.length + 1,
    feedback: parsed.data.feedback,
  };

  database.push(newItem);

  res.status(201).json({
    success: true,
    message: newItem,
  });
});
