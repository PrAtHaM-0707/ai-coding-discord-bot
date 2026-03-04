const Guild = require("../models/Guild");
const askAI = require("../services/groq");

module.exports = {
  name: "messageCreate",

  async execute(message) {
    if (message.author.bot) return;
    if (!message.guild) return;

    const guild = await Guild.findOne({
      guildId: message.guild.id,
    });

    if (!guild) return;

    if (message.channel.id !== guild.aiChannelId) return;

    await message.channel.sendTyping();

    try {
      const response = await askAI(message.content);

      message.reply(response);
    } catch (error) {
      console.error(error);

      message.reply("AI error occurred.");
    }
  },
};
