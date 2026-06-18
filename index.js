require('dotenv').config();

const {
  Client,
  GatewayIntentBits,
  SlashCommandBuilder,
  REST,
  Routes
} = require('discord.js');

// 🔑 CONFIG
const TOKEN = process.env.DISCORD_TOKEN;
const CLIENT_ID = "1498388997343412436";

// 🤖 CLIENT
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

// 📦 COMMANDES SLASH
const commands = [
  new SlashCommandBuilder()
    .setName('rrs')
    .setDescription('Rejoindre la faction [R2F]'),

  new SlashCommandBuilder()
    .setName('membre')
    .setDescription('Afficher tous les membres du serveur')
].map(cmd => cmd.toJSON());

// 🚀 DEPLOY COMMANDES
const rest = new REST({ version: '10' }).setToken(TOKEN);

(async () => {
  try {
    console.log("🔄 Déploiement des commandes...");

    await rest.put(
      Routes.applicationCommands(CLIENT_ID),
      { body: commands }
    );

    console.log("✅ Commandes installées !");
  } catch (error) {
    console.error("❌ Erreur commandes :", error);
  }
})();

// 📡 READY
client.once('ready', () => {
  console.log(`🔥 Connecté en tant que ${client.user.tag}`);
});

// ⚙️ COMMANDES
client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  // 🟢 /rrs
  if (interaction.commandName === 'rrs') {
    const role = interaction.guild.roles.cache.find(r => r.name === "[R2F]");

    if (!role) {
      return interaction.reply("❌ rôle [R2F] introuvable");
    }

    await interaction.member.roles.add(role);
    await interaction.member.setNickname(`[R2F] ${interaction.user.username}`);

    return interaction.reply("✅ Tu as rejoint la faction [R2F]");
  }

  // 🟢 /membre
  if (interaction.commandName === 'membre') {
    await interaction.guild.members.fetch();

    const list = interaction.guild.members.cache
      .map(m => `• ${m.user.username}`)
      .join("\n")
      .slice(0, 1900);

    return interaction.reply({
      content: `👥 Membres du serveur :\n\n${list}`
    });
  }
});

// 🔐 LOGIN
client.login(TOKEN);