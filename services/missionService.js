import MissionModel from "../models/Mission.js";

export async function getTodayMission() {

  const today =
    new Date()
      .toLocaleDateString(
        "en-CA",
        {
          timeZone:
            "America/Los_Angeles",
        }
      );

  console.log(
    "🔍 Looking for date:",
    today
  );

  const mission =
    await MissionModel.findOne({
      date: today,
    });

  console.log(
    "📦 Mission Found:",
    mission?.date || "NONE"
  );

  return mission;
}