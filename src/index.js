require("dotenv").config();

const fs = require("fs");
const path = require("path");

const { Client, GatewayIntentBits } = require("discord.js");

const connectDatabase = require("./config/database");
const loadCommands = require("./utils/loadCommands");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

loadCommands(client);

const eventsPath = path.join(__dirname, "events");
const eventFiles = fs.readdirSync(eventsPath);

for (const file of eventFiles) {
  const event = require(`./events/${file}`);

  if (event.once) {
    client.once(event.name, (...args) => event.execute(...args, client));
  } else {
    client.on(event.name, (...args) => event.execute(...args, client));
  }
}

connectDatabase();

client.login(process.env.DISCORD_TOKEN);
