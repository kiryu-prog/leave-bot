const fs = require('fs');
const path = require('path');
const readline = require('readline');

// ★ node で実行中かどうかの判定（argv[1] が .js/.cjs なら node 実行の可能性が高い）
const isNodeRun = !!(process.argv[1] && /\.(c|m)?js$/i.test(process.argv[1]));

// ★ exe 実行時は exe の場所、node 実行時はソースの場所
const baseDir = isNodeRun ? __dirname : path.dirname(process.execPath);

const configPath = path.join(baseDir, 'config.json');

function ask(question) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise(resolve =>
	rl.question(question, answer => {
  	rl.close();
  	resolve(answer.trim());
	})
  );
}

async function loadConfig() {
  if (fs.existsSync(configPath)) {
	return JSON.parse(fs.readFileSync(configPath, 'utf8'));
  }

  console.log('=== 初回起動設定 ===');

  // Token（絶対に他人に見せない）
  const token = await ask('Bot Token を入力してください: ');

  // アプリケーションID（Developer Portal > General Information の "Application ID"）
  const clientId = await ask('Application ID（CLIENT_ID）を入力してください: ');

  const config = { TOKEN: token, CLIENT_ID: clientId };

  fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
  console.log(`config.json を作成しました: ${configPath}`);
  console.log('再起動してください。');
  process.exit(0);
}

// ★これが無いと require('./config') で読めても関数として扱えずエラーになります
module.exports = loadConfig;
