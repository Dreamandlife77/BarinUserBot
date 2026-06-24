import mongoose from "mongoose";

const TelegramUserSchema =
  new mongoose.Schema({
    telegramId: {
      type: Number,
      required: true,
      unique: true,
    },
    //username: String,
    //firstName: String,
    createdAt: {
      type: Date,
      default: Date.now,
    },
  });

export default mongoose.model(
  "TelegramUser",
  TelegramUserSchema
);