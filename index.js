const { Client, Collection, GatewayIntentBits, Events } = require('discord.js');
const fs = require('fs');
const path = require('path');
const loadConfig = require('./config');

(async () => {
  const config = await loadConfig();

  // 🔽 ここに入れる（重要）
  if (!config.TOKEN || !config.CLIENT_ID) {
    console.error('ERROR: 設定が不足しています');
    console.error('TOKEN または CLIENT_ID が設定されていません');
    console.error('同じフォルダに .env を作成してください');
    process.exit(1);
  }
  // 🔼 ここまで

  const client = new Client({
    intents: [
      GatewayIntentBits.Guilds,
      GatewayIntentBits.GuildVoiceStates
    ]
  });

  client.commands = new Collection();

  const commands = require('./commands');

  for (const command of commands) {
    client.commands.set(command.data.name, command);
  }


  client.once(Events.ClientReady, () => {
    console.log(`ログイン完了: ${client.user.tag}`);
    console.log('Botは稼働中です。ウィンドウを閉じないでください。');
  });

  client.on(Events.InteractionCreate, async interaction => {
    if (!interaction.isChatInputCommand()) return;
    const command = client.commands.get(interaction.commandName);
    if (!command) return;

    try {
      await command.execute(interaction);
    } catch (e) {
      console.error(e);
    }
  });

  await client.login(config.TOKEN);
})();
