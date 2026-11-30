// Лабораторна робота №5. Перевірка даних форми (без відправки на сервер)

var form = document.getElementById("order-form");
var messages = document.getElementById("messages");
var result = document.getElementById("result");
var fill = document.getElementById("fill");
var fillText = document.getElementById("fill-text");
var total = document.getElementById("total");

// Рахуємо суму: ціна препарату * кількість
function updateTotal() {
  var select = document.getElementById("medicine");
  var qty = parseInt(document.getElementById("qty").value, 10);
  var option = select.options[select.selectedIndex];
  var price = parseInt(option.getAttribute("data-price"), 10);
  if (isNaN(price) || isNaN(qty) || qty < 1) {
    total.value = "0 грн";
  } else {
    total.value = price * qty + " грн";
  }
}

// Показуємо, скільки обов'язкових полів заповнено
function updateProgress() {
  var ids = ["fullname", "phone", "pass", "medicine", "qty", "pharmacy", "week"];
  var filled = 0;
  for (var i = 0; i < ids.length; i++) {
    if (document.getElementById(ids[i]).value.trim() !== "") {
      filled++;
    }
  }
  var count = ids.length + 1;
  if (document.getElementById("agree").checked) {
    filled++;
  }
  var percent = Math.round((filled / count) * 100);
  fill.value = percent;
  fillText.textContent = percent + "%";
}

// Перевірка всіх полів. Повертає список помилок
function checkForm() {
  var errors = [];

  var name = document.getElementById("fullname").value.trim();
  if (!/^[A-Za-zА-Яа-яІіЇїЄєҐґ'’-]{2,}\s+[A-Za-zА-Яа-яІіЇїЄєҐґ'’-]{2,}$/.test(name)) {
    errors.push("Вкажіть прізвище та ім’я (два слова, лише літери).");
  }

  var phone = document.getElementById("phone").value.trim();
  if (!/^\+380[0-9]{9}$/.test(phone)) {
    errors.push("Телефон має бути у форматі +380501234567.");
  }

  var pass = document.getElementById("pass").value;
  if (pass.length < 6 || !/[0-9]/.test(pass)) {
    errors.push("Пароль: щонайменше 6 символів і хоча б одна цифра.");
  }

  if (document.getElementById("medicine").value === "") {
    errors.push("Оберіть препарат зі списку.");
  }

  var qty = Number(document.getElementById("qty").value);
  if (!Number.isInteger(qty) || qty < 1 || qty > 20) {
    errors.push("Кількість упаковок — ціле число від 1 до 20.");
  }

  if (document.getElementById("pharmacy").value.trim() === "") {
    errors.push("Вкажіть аптеку для самовивозу.");
  }

  if (document.getElementById("week").value === "") {
    errors.push("Оберіть тиждень отримання.");
  }

  var call = document.getElementById("calltime").value.trim();
  if (call !== "" && !/^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}Z$/.test(call)) {
    errors.push("Час дзвінка вказуйте так: 2026-12-05T10:00Z.");
  }

  var files = document.getElementById("recipe").files;
  if (files.length > 3) {
    errors.push("Можна додати не більше трьох файлів.");
  }
  for (var i = 0; i < files.length; i++) {
    if (files[i].size > 2 * 1024 * 1024) {
      errors.push("Файл «" + files[i].name + "» більший за 2 МБ.");
    }
  }

  if (!document.getElementById("agree").checked) {
    errors.push("Потрібно погодитися з правилами замовлення.");
  }
  return errors;
}

function showMessages(list, isError) {
  messages.innerHTML = "";
  messages.className = isError ? "errors" : "";
  for (var i = 0; i < list.length; i++) {
    var p = document.createElement("p");
    p.textContent = list[i];
    messages.appendChild(p);
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // форма нікуди не відправляється
  result.hidden = true;

  var isDraft = event.submitter && event.submitter.id === "btn-draft";
  if (isDraft) {
    showMessages(["Чернетку збережено (перевірка даних пропущена)."], false);
    return;
  }

  var errors = checkForm();
  if (errors.length > 0) {
    showMessages(errors, true);
    return;
  }

  showMessages(["Усі дані введено правильно."], false);
  var select = document.getElementById("medicine");
  result.textContent = "Замовлення прийнято: " +
    document.getElementById("fullname").value.trim() + ", " +
    select.options[select.selectedIndex].text + " × " +
    document.getElementById("qty").value + ", сума " + total.value + ".";
  result.hidden = false;
});

form.addEventListener("reset", function () {
  // після очищення оновлюємо суму та індикатор
  setTimeout(function () {
    messages.innerHTML = "";
    result.hidden = true;
    updateTotal();
    updateProgress();
  }, 0);
});

form.addEventListener("input", function () { updateTotal(); updateProgress(); });
form.addEventListener("change", function () { updateTotal(); updateProgress(); });
updateTotal();
updateProgress();