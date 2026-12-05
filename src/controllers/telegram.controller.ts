import { Request, Response } from "express";
import { sendMessage } from "../lib/telegram.js";

export const handleTelegramWebhook = async (req: Request, res: Response) => {
  // only Telegram knows this secret, so this blocks fake requests
  const secret = req.header("X-Telegram-Bot-Api-Secret-Token");
  if (secret !== process.env.TELEGRAM_WEBHOOK_SECRET) {
    return res.sendStatus(403);
  }

  // answer Telegram right away, otherwise it keeps retrying
  res.sendStatus(200);

  const message = req.body.message;
  if (!message?.text) return;

  // step 1: just echo back to test the connection
  await sendMessage(message.chat.id, `You sent: ${message.text}`);
};