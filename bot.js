import { Telegraf } from "telegraf";
import dotenv from "dotenv";
import TelegramUser from "./models/TelegramUser.js";
import { connectDB } from "./config/db.js";
import { getTodayMission } from "./services/missionService.js";
import { startMissionScheduler } from "./cron/missionScheduler.js";

dotenv.config();

const bot = new Telegraf(
  process.env.BOT_TOKEN
);

connectDB();

console.log(
  "🚀 USER BOT RUNNING"
);

console.log(
  "🕒 Current Time:",
  new Date().toString()
);

startMissionScheduler(bot);

bot.start(async (ctx) => {

  await TelegramUser.findOneAndUpdate(
  {
    telegramId: ctx.from.id
  },
  {
    $set: {
      telegramId: ctx.from.id
    }
  },
  {
    upsert: true,
    new: true
  }
);

  ctx.reply(
    "✅ You will receive daily missions."
  );

  const mission =
    await getTodayMission();

  return ctx.reply(`
🕒 Current Time

${new Date().toString()}

${
  mission
    ? `📅 Today Mission Loaded`
    : `📭 No mission today`
}
`);
});

bot.launch();