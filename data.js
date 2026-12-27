// Спільні дані для всіх сторінок

// Початкові банки (з класу "Банк": назва, клієнти, кредити)
const defaults = [
  { id: 1, name: "ПриватБанк", clients: 20000000, loans: 1500000, updated: Date.now() },
  { id: 2, name: "Монобанк",   clients: 9000000,  loans: 800000,  updated: Date.now() },
  { id: 3, name: "Ощадбанк",   clients: 12000000, loans: 600000,  updated: Date.now() },
  { id: 4, name: "Райффайзен", clients: 3000000,  loans: 400000,  updated: Date.now() },
  { id: 5, name: "Укрсиббанк", clients: 2000000,  loans: 250000,  updated: Date.now() }
];

// Прочитати банки: з пам'яті браузера (localStorage), а якщо там пусто — початкові
function loadBanks() {
  const saved = localStorage.getItem("banks");
  return saved ? JSON.parse(saved) : defaults;
}

// Зберегти список банків у пам'ять браузера
function saveBanks(list) {
  localStorage.setItem("banks", JSON.stringify(list));
}
