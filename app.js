
// app.js
const loadConfig = require('./config');

async function registerCommands() {
  const { REST, Routes } = require('discord.js');
  const commands = require('./commands');

  const config = await loadConfig();
  const rest = new REST({ version: '10' }).setToken(config.TOKEN);
  const body = commands.map(cmd => cmd.data.toJSON());

  console.log('コマンド登録中...');
  await rest.put(Routes.applicationCommands(config.CLIENT_ID), { body });
  console.log('コマンド登録完了');
}

async function runBot() {
  require('./index'); // いまの index.js をそのまま使う（中で login まで行く）
}

(async () => {
  const mode = (process.argv[2] || 'run').toLowerCase();
  if (mode === 'register') return registerCommands();
  return runBot();
})();

