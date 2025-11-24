const fs = require('fs');
const TelegramApi = require('node-telegram-bot-api');
const {gameOptions, againOptions} = require('./options');
const botToken = '8592150451:AAHlnv-aXnHdiMcjy5aEgOI-usSvmmlZL4s';
 const femaleNames = ['София','Полина', // 'Злата', 'Казашка', 'Даша', 'Надя', 'Диана', 'Катя', 'Влада'
];

const slutToGuess = new Map();

const bot = new TelegramApi(botToken, { polling: true});

const chats = {};



const startGame = async (chatId) => {
    await bot.sendMessage(chatId, 'Сейчас я загадаю число от 0 до 9, а ты должен его отгадать');
        const randomNumber = Math.floor(Math.random() * 10);
        chats[chatId] = randomNumber;
        await bot.sendMessage(chatId, 'Отгадывай', gameOptions);
}

bot.setMyCommands([
    {command: '/start', description: 'Привітання'},
    {command: '/info', description: 'Інформація про бота'},
    {command: '/slutgame', description: 'Гра про дівчат легкої поведінки'},
    {command: '/game', description: 'Вгадування числа'}
])  

bot.on('message',async msg => {
    const text = msg.text;
    const chatId = msg.chat.id;

    if (text === '/start') {
     return bot.sendMessage(chatId, `Привет, напоминаю что Ярик хуесос`);
     await bot.sendSticker(chatId, 'https://cdn2.combot.org/chapizdosina/webp/0xf09f90b6.webp');
    }
    if (text === '/info') {
     return bot.sendMessage(chatId, `${msg.from.first_name}, этот бот создавался 20.11.25 в общежитии Адары на коленке`);
    }
    if (text ==='/slutgame') {
        const slutIndex = Math.floor(Math.random() * femaleNames.length);

        slutToGuess.set(chatId, femaleNames[slutIndex]);
        return await bot.sendMessage(chatId, 'Сейчас я загадаю проститутку, а ты должен ее отгадать', {
            reply_markup: {
                keyboard: femaleNames.map(name => ([{text: name}])),
                resize_keyboard: true,
                one_time_keyboard: true,
            }   
        });
    }
    if (text === '/game') {
        return startGame(chatId);
    }

   if (slutToGuess.has(chatId)) {
        const selectedSlut = slutToGuess.get(chatId);
         slutToGuess.delete(chatId)
        if (text === selectedSlut) {
            return await bot.sendMessage(chatId, `Поздравляю, ты угадал проститутку ${selectedSlut}!`,
        {reply_markup: {
            remove_keyboard: true,
        }});
        }
        
      
        return await bot.sendMessage(chatId,`Не правильно, шлюхой была ${selectedSlut}`,
        {reply_markup:{
            remove_keyboard: true,
        }});
    }
    return bot.sendMessage(chatId, 'Иди нахуй отсюда, в Адаре таким не место' );
})

bot.on('callback_query', msg => {
    const data = msg.data;
    const chatId = msg.message.chat.id;
    if (data === '/again') {
        return startGame(chatId);
    }
    if(data === chats[chatId]) {
        return bot.sendMessage(chatId, `Поздравляю гнида, ты угадал цифру ${chats[chatId]}!`, againOptions);
    } else {
        return bot.sendMessage(chatId, `Ебать ты тупой, я загадывал цифру ${chats[chatId]}`, againOptions)
    }
})
// 15:38


