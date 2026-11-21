const TelegramBot = require('node-telegram-bot-api');
const token = '9087532106:AAG_yPrVnVVBtf5xFBDZ1yvp_ZYVcU1v4NY
';
const bot = new TelegramBot(token, {polling: true});

bot.on('message', (msg) => {
const chatId = msg.chat.id;
bot.sendMessage(chatId, 'سلام! من آنلاین هستم.');
});
