import mongoose from "mongoose";

const missionSchema = new mongoose.Schema({
  date: String,
  code: String,
  missions: [String],
  active: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Mission", missionSchema);