// Importa as classes necessárias da biblioteca discord.js
const { Client, GatewayIntentBits, Events } = require('discord.js');

// Carrega as variáveis de ambiente do arquivo .env
require('dotenv').config();

// Cria uma nova instância do Cliente do Bot com as permissões (Intents) necessárias
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
});

const PREFIX = '!';

// Evento executado uma vez quando o bot está pronto e online
client.once(Events.ClientReady, (readyClient) => {
  console.log(`Bot está online! Logado como ${readyClient.user.tag}`);
  readyClient.user.setActivity('Respondendo a comandos!');
});

// Evento executado sempre que uma nova mensagem é criada no servidor
client.on(Events.MessageCreate, (message) => {
  // Ignora mensagens de outros bots para evitar loops infinitos
  if (message.author.bot) return;

  // Ignora mensagens que não começam com o prefixo definido
  if (!message.content.startsWith(PREFIX)) return;

  // Extrai o comando da mensagem
  const command = message.content.slice(PREFIX.length).trim().split(/ +/)[0].toLowerCase();

  // Estrutura de comandos
  if (command === 'ping') {
    message.reply(`Pong!`);
  }
});

// Faz o login do bot usando o token armazenado nas variáveis de ambiente
const token = process.env.DISCORD_TOKEN;
if (!token) {
  console.error("Erro: O DISCORD_TOKEN não foi encontrado. Verifique as variáveis de ambiente.");
  process.exit(1); // Encerra o processo com um código de erro
}

client.login(token);