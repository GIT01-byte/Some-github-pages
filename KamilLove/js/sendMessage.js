document
  .getElementById("feedbackForm")
  .addEventListener("submit", async function (event) {
    event.preventDefault();

    // 1. Получаем данные из формы
    const name = document.getElementById("name").value.trim();
    const group = document.getElementById("group").value;
    const messageText = document.getElementById("message").value.trim();

    const submitBtn = document.getElementById("submitBtn");
    const errorMessage = document.getElementById("errorMessage");
    const successMessage = document.getElementById("successMessage");

    // 2. Формируем текст сообщения
    const text = `📩 <b>Новое сообщение с сайта!</b>\n\n👤 <b>Имя:</b> ${name}\n🎓 <b>Группа:</b> ${group}\n\n💬 <b>Сообщение:</b>\n${messageText}`;

    // 3. НАСТРОЙКИ БОТА
    const BOT_TOKEN = "8962757797:AAGMLq27M2oTo4RrW9VFkqoaEepFZbxqfa8";
    const CHAT_ID = "6250684956";
    const url = `https://api.gomerdomen.ru/bot${BOT_TOKEN}/sendMessage`;

    // Подготовка интерфейса
    submitBtn.disabled = true;
    submitBtn.textContent = "Отправка...";
    errorMessage.style.display = "none";
    successMessage.style.display = "none";

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: text,
          parse_mode: "HTML",
        }),
      });

      const result = await response.json();

      if (result.ok) {
        // УСПЕХ: Показываем сообщение, очищаем поля
        successMessage.style.display = "block";
        document.getElementById("name").value = "";
        document.getElementById("message").value = "";

        // Прячем сообщение об успехе через 4 секунды
        setTimeout(() => {
          successMessage.style.display = "none";
        }, 4000);

        // Кулдаун на кнопку (5 секунд), чтобы не спамили
        let timeLeft = 5;
        submitBtn.textContent = `Ждите ${timeLeft} сек...`;

        const timer = setInterval(() => {
          timeLeft--;
          submitBtn.textContent = `Ждите ${timeLeft} сек...`;

          if (timeLeft <= 0) {
            clearInterval(timer);
            submitBtn.disabled = false;
            submitBtn.textContent = "Отправить сообщение";
          }
        }, 1000);
      } else {
        // ОШИБКА ОТ TELEGRAM
        console.error("Telegram Error:", result.description);
        errorMessage.textContent = `❌ Ошибка: ${result.description}`;
        errorMessage.style.display = "block";

        submitBtn.disabled = false;
        submitBtn.textContent = "Отправить сообщение";
      }
    } catch (error) {
      // СЕТЕВАЯ ОШИБКА
      console.error("Network Error:", error);
      errorMessage.textContent =
        "❌ Не удалось связаться с сервером. Проверьте интернет.";
      errorMessage.style.display = "block";

      submitBtn.disabled = false;
      submitBtn.textContent = "Отправить сообщение";
    }
  });
