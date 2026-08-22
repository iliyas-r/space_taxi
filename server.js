import "dotenv/config";
import express from "express";
import cors from "cors";
import { Bot } from "grammy";

//настройка экспресс
const app = express();
const PORT = process.env.PORT || 3000;

//мидлвари
app.use(cors()); //разрешаем запрос с других источников
app.use(express.json()); //парсинг json из тела запроса
app.use(express.static("public")); //раздаём статику (htm js css)

//настройка бота
const bot = new Bot(process.env.BOT_TOKEN);

//id чата куда будут приходить заказы
const CHAT_ID = "-5405811939";

//enpoint для заказов
app.post("/api/order", async (req, res) => {
  console.log("Получен заказ:", req.body);
  try {
    const { name, phone, distination, comment } = req.body;
    // формируем красивое сообщение для теллеграмм
    const message = `
🚀 *НОВЫЙ ЗАКАЗ SPACETAXI!*

👤 *Клиент:* ${name}
📞 *Телефон:* ${phone}
📍 *Назначение:* ${distination}
📝 *Пожелания:* ${comment || "нет"}

🕒 *Время заказа:* ${new Date().toLocaleString("ru-RU")}

✈️ *Статус:* Ожидает подтверждения
        `;
    //отправляем сообщение в телеграмм
    console.log("mesage:", message);
    await bot.api.sendMessage(CHAT_ID,message, {parse_mode:"Markdown"})


    res.json({success:true, message:'✅Заказ отправлен, скоро с вами свяжется диспетчер!'})
  } catch(error) {
    console.error('Ошибка при обработке заказа:', error);
        res.status(500).json({
            success: false,
            error: 'Сервер временно недоступен. Попробуйте позже.'
        });
  }
});

//запуск сервера
app.listen(PORT, () => {
  console.log("🚀SpaceTaxi запущен!");
  console.log(`📡Локально: http://localhost:${PORT}`);
  console.log("🤖Бот готов принимать заказы!");
});
