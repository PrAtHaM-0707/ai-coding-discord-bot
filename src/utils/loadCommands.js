const fs = require("fs");
const path = require("path");

function loadCommands(client) {
  client.commands = new Map();

  const commandsPath = path.join(__dirname, "../commands");

  const commandFiles = fs.readdirSync(commandsPath);

  for (const file of commandFiles) {
    const command = require(`../commands/${file}`);

    client.commands.set(command.data.name, command);
  }
}

module.exports = loadCommands;
