import MissionModel from "../models/Mission.js";

export async function getTodayMission() {

  const now = new Date();

  const year = now.getFullYear();

  const month = String(now.getMonth() + 1).padStart(2, "0");

  const day = String(now.getDate()).padStart(2, "0");

  const today = `${year}-${month}-${day}`;

  console.log("🔍 Looking for date:", today);

  const mission = await MissionModel.findOne({
    date: today,
  });

  console.log(
    "📦 Mission Found:",
    mission?.date || "NONE"
  );

  return mission;
}