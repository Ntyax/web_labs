const form = document.querySelector("#bankForm");
const modal = document.querySelector("#modal");
const mode = document.body.dataset.mode;   // "create" або "edit"
let banks = loadBanks();                   // усі банки зі спільного файлу data.js
let editingBank = null;                    // банк, який редагуємо (лише на сторінці Edit)

// Модальне вікно: ok = true → зелене (успіх), false → червоне (помилка)
function showModal(title, text, ok = false) {
  document.querySelector("#modalTitle").textContent = title;
  document.querySelector("#modalText").textContent = text;
  document.querySelector("#modalBox").classList.toggle("ok", ok);
  modal.classList.remove("hidden");
}
document.querySelector("#modalClose").onclick = () => modal.classList.add("hidden");

// ===== Сторінка Edit: заповнюємо поля даними банку =====
if (mode === "edit") {
  // з адреси edit.html?id=3 беремо число 3
  const id = Number(new URLSearchParams(location.search).get("id"));
  editingBank = banks.find(b => b.id === id);   // find — шукаємо банк за id

  if (editingBank) {
    document.querySelector("#fName").value = editingBank.name;
    document.querySelector("#fClients").value = editingBank.clients;
    document.querySelector("#fLoans").value = editingBank.loans;
  } else {
    showModal("Oh snap!", "Bank not found. Open Edit from the My Banks page.");
  }
}

// ===== Відправка форми =====
form.addEventListener("submit", e => {
  e.preventDefault();  // не перезавантажувати сторінку

  // 1. Перевірка HTML-атрибутів (required, minlength, pattern, min, step...)
  for (const input of form.querySelectorAll("input")) {
    if (!input.checkValidity()) {
      const label = input.parentElement.firstChild.textContent.trim();
      showModal("Oh snap!", label + ": " + input.validationMessage);
      input.focus();
      return;
    }
  }

  const name = document.querySelector("#fName").value.trim();
  const clients = Number(document.querySelector("#fClients").value);
  const loans = Number(document.querySelector("#fLoans").value);

  // 2. Перевірка логіки, яку HTML не вміє
  if (loans > clients * 100) {
    showModal("Oh snap!", "Too many loans for this number of clients.");
    return;
  }

  // 3. Усе добре
  if (mode === "create") {
    banks.push({ id: Date.now(), name, clients, loans, updated: Date.now() });
    saveBanks(banks);
    showModal("Success!", `Bank "${name}" created. Check the My Banks page.`, true);
    form.reset();
  } else {
    if (!editingBank) {
      showModal("Oh snap!", "Bank not found. Open Edit from the My Banks page.");
      return;
    }
    Object.assign(editingBank, { name, clients, loans, updated: Date.now() });
    saveBanks(banks);
    showModal("Success!", `Bank "${name}" was updated.`, true);
  }
});