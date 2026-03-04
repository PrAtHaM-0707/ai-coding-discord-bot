const mongoose = require("mongoose");

const guildSchema = new mongoose.Schema({

  guildId: {
    type: String,
    required: true,
    unique: true
  },

  aiChannelId: {
    type: String,
    default: null
  }

}, { timestamps: true });

module.exports = mongoose.model("Guild", guildSchema);