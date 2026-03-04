const { SlashCommandBuilder } = require("@discordjs/builders");
const Guild = require("../models/Guild");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("set-ai-channel")
    .setDescription("Set AI channel")
    .addChannelOption((option) =>
      option.setName("channel").setDescription("AI channel").setRequired(true),
    ),

  async execute(interaction) {
    if (!interaction.member.permissions.has("Administrator")) {
      return interaction.reply({
        content: "Admin only command",
        ephemeral: true,
      });
    }

    const channel = interaction.options.getChannel("channel");

    let guild = await Guild.findOne({
      guildId: interaction.guild.id,
    });

    if (!guild) {
      guild = new Guild({
        guildId: interaction.guild.id,
        aiChannelId: channel.id,
      });
    } else {
      guild.aiChannelId = channel.id;
    }

    await guild.save();

    interaction.reply(`AI channel set to ${channel}`);
  },
};
