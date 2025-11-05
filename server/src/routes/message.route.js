import express from "express";

export const MessageRouter = express.Router();

MessageRouter.get("/message", (req, res) => {
  res.json({
    message: "Hello this message is coming from syphar server",
  });
});
