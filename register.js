const { REST, Routes } = require('discord.js');
const loadConfig = require('./config');
const commands = require('./commands');

(async () => {
  const config = await loadConfig();

  const rest = new REST({ version: '10' }).setToken(config.TOKEN);

  const body = commands.map(cmd => cmd.data.toJSON());

  try {
    console.log('コマンド登録中...');
    await rest.put(
      Routes.applicationCommands(config.CLIENT_ID),
      { body }
    );
    console.log('コマンド登録完了');
  } catch (error) {
    console.error(error);
  }
})();
