import cron from "node-cron";
import { getTodayMission } from "../services/missionService.js";
import TelegramUser from "../models/TelegramUser.js";

export function startMissionScheduler(bot) {
  console.log("🟢 Mission Scheduler Started");

  console.log(
  "UTC:",
  new Date().toISOString()
);

console.log(
  "LA:",
  new Date().toLocaleString(
    "en-US",
    { timeZone: "America/Los_Angeles" }
  )
);

  // Every day at 00:00
 cron.schedule(
  "0 0 * * *",
  async () => {
    console.log(
      "🔥 MIDNIGHT TRIGGER:",
      new Date().toString()
    );

    try {
      const mission =
        await getTodayMission();

      if (!mission) {
        console.log(
          "📭 No mission found for today."
        );

        return;
      }

      const text = `
⛏️ BARIN DAILY MISSION

📅 DATE: ${mission.date}
🔑 CODE: ${mission.code || "N/A"}

🧩 MISSIONS:

${mission.missions
  .map((m, i) => `${i + 1}. ${m}`)
  .join("\n")}
`;

      const users =
   await TelegramUser.find();

for (const user of users) {

  try {

    await bot.telegram.sendMessage(
      user.telegramId,
      text
    );

  } catch (err) {

    console.log(
      `Cannot send to ${user.telegramId}`
    );

  }

}

      console.log(
        "✅ Daily mission posted"
      );

    } catch (err) {
      console.log(
        "❌ Scheduler Error:",
        err.message
      );
    }
  },
  // {
  //   timezone:
  //     "America/Los_Angeles",
  // }
);
}