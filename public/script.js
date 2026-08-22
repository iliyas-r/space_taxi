// УПРАВЛЕНИЕ МОДАЛКОЙ
const modal = document.getElementById("modal");
const orderBtn = document.getElementById("orderBtn");
const closeBtn = document.getElementById("closeModal");

// открыть модальное окно
orderBtn.addEventListener("click", () => {
  modal.classList.add("active");
  //   document.body.style.overflow = "hidden"; //запрет скрола фона
});

//закрытие по крестику
closeBtn.addEventListener("click", () => {
  modal.classList.remove("active");
});

// закрыть по клику вне окна
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("active");
  }
});

//закрыть по esc
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("active")) {
    modal.classList.remove("active");
  }
});

//обработка формы
const formElement = document.getElementById("orderForm");

const formBtn = document.getElementById("submitBtn");

formElement.addEventListener("submit", async (e) => {
  e.preventDefault();

  // собираем данне
  const orderData = {
    name: document.getElementById("name").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    distination: document.getElementById("distination").value,
    comment: document.getElementById("comment").value.trim(),
  };
  // console.log('orderData:', orderData)

  //простая валидация
  if (!orderData.name || orderData.name.length < 2) {
    alert("Введите ваше имя!");
    return;
  }
  if (/\d/.test(orderData.name)) {
    alert("Имя не должно содержать цифры!");
    return;
  }

  if (!orderData.phone || orderData.phone.length < 11) {
    alert("Введи кореектный номер телефона!");
    return;
  }
  //меняем тест кнопки
  const nameBtn = formBtn.textContent;
  formBtn.textContent = "⏳Отправка данных...";
  formBtn.disabled = true;

  //трай кетч
  try {
    //временно: просто показываем данные в консоли
    console.log("orderData:", orderData);

    //отправка фетч запроса на сервер
    const response = await fetch("/api/order", {
      method: "post",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({...orderData, distination: getDistanationText(orderData.distination)}),
    });
    //парсим ответ от сервера
    const result =await response.json()


    //обработка ответа 
    if ( response.ok && result.success) {
       alert(
      `👤${orderData.name}\n📞${orderData.phone}\n📍${getDistanationText(orderData.distination)}\n💬${orderData.comment || "Без пожеланий"} \n ${result.message}`,
    );

    }

//обработка ошибки
    if ( !response.ok && !result.success) {
       alert(
      `${result.error}`,
    );
    
    }


    
    // сброс формы
    formElement.reset();
    // modal.classList.remove("active")
  } catch (error) {
    console.error("ошибка:", error);
    alert("Что-то пошло не так!\nПопробуйте в следующий раз!");
  } finally {
    formBtn.textContent = nameBtn;
    formBtn.disabled = false;
  }
});

function getDistanationText(value) {
  const map = {
    iss: "🛰️Международная космическая станция",
    moon: "🌙Луна",
    mars: "🔴Марс",
    hotel: "🏨Отель",
  };
  return map[value];
}
