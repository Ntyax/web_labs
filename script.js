let banks = [
  { id: 1, name: "ПриватБанк", clients: 20000000, loans: 1500000, updated: Date.now() },
  { id: 2, name: "Монобанк",   clients: 9000000,  loans: 800000,  updated: Date.now() },
  { id: 3, name: "Ощадбанк",   clients: 12000000, loans: 600000,  updated: Date.now() },
  { id: 4, name: "Райффайзен", clients: 3000000,  loans: 400000,  updated: Date.now() },
  { id: 5, name: "Укрсиббанк", clients: 2000000,  loans: 250000,  updated: Date.now() }
];
let nextId = 6;        // id для нових банків
let editingId = null;  // null = створюємо, число = редагуємо
let searchText = "";   // що шукаємо
let sortOn = false;    // чи ввімкнене сортування

// елементи сторінок
const list = document.querySelector("#list");
const alertBox = document.querySelector("#alertBox");

// перемикання сторінок
function showPage(name) {
  document.querySelector("#pageView").classList.toggle("hidden", name !== "view");
  document.querySelector("#pageForm").classList.toggle("hidden", name === "view");
  document.querySelector("#searchBox").classList.toggle("hidden", name !== "view");
  document.querySelector("#navView").classList.toggle("active", name === "view");
  document.querySelector("#navCreate").classList.toggle("active", name !== "view");
  alertBox.classList.add("hidden");
  if (name === "view") render();
}

// показ карток
function timeAgo(ts) {
  const min = Math.floor((Date.now() - ts) / 60000);
  return min < 1 ? "just now" : min + " mins ago";
}

function render() {
  // filter — пошук за назвою
  let result = banks.filter(b => b.name.toLowerCase().includes(searchText.toLowerCase()));
  // sort — від найбільшої кількості клієнтів
  if (sortOn) result = [...result].sort((a, b) => b.clients - a.clients);

  list.innerHTML = "";  // спочатку очищаємо
  // map — робимо HTML для кожного банку, insertAdjacentHTML — вставляємо в кінець списку
  result.map(b => {
    list.insertAdjacentHTML("beforeend", `
      <div class="card">
        <div class="img">235x180</div>
        <div class="body">
          <h3>${b.name}</h3>
          <p>Clients: ${b.clients.toLocaleString("uk-UA")}</p>
          <p>Issued loans: ${b.loans.toLocaleString("uk-UA")}</p>
          <small>Last updated ${timeAgo(b.updated)}</small>
        </div>
        <div class="btns">
          <button class="edit" onclick="openEdit(${b.id})">Edit</button>
          <button class="remove" onclick="removeBank(${b.id})">Remove</button>
        </div>
      </div>`);
  });
  if (result.length === 0) list.insertAdjacentHTML("beforeend", "<p>Nothing found</p>");
}

// create edit remove
function openCreate() {
  editingId = null;
  document.querySelector("#formTitle").textContent = "Create bank";
  document.querySelector("#submitBtn").textContent = "Submit";
  document.querySelector("#bankForm").reset();
  showPage("create");
}

function openEdit(id) {
  const b = banks.find(x => x.id === id);   // find — знаходимо банк за id
  editingId = id;
  document.querySelector("#formTitle").textContent = "Edit bank";
  document.querySelector("#submitBtn").textContent = "Edit";
  document.querySelector("#fName").value = b.name;
  document.querySelector("#fClients").value = b.clients;
  document.querySelector("#fLoans").value = b.loans;
  showPage("edit");
}

function removeBank(id) {
  banks = banks.filter(b => b.id !== id);   // залишаємо всіх, крім видаленого
  render();
}

// відправка форми і перевірка
document.querySelector("#bankForm").addEventListener("submit", e => {
  e.preventDefault();  // не перезавантажувати сторінку
  const name = document.querySelector("#fName").value.trim();
  const clients = Number(document.querySelector("#fClients").value);
  const loans = Number(document.querySelector("#fLoans").value);

  let error = "";
  if (name.length < 2) error = "Name must have at least 2 characters.";
  else if (!Number.isInteger(clients) || clients < 0) error = "Clients must be a whole number ≥ 0.";
  else if (!Number.isInteger(loans) || loans < 0) error = "Loans must be a whole number ≥ 0.";

  if (error) {
    document.querySelector("#alertText").textContent = error;
    alertBox.classList.remove("hidden");
    return;
  }

  if (editingId === null) {
    banks.push({ id: nextId++, name, clients, loans, updated: Date.now() });
  } else {
    Object.assign(banks.find(x => x.id === editingId), { name, clients, loans, updated: Date.now() });
  }
  showPage("view");
});

// кнопки
document.querySelector("#navView").onclick = () => showPage("view");
document.querySelector("#navCreate").onclick = openCreate;
document.querySelector("#alertClose").onclick = () => alertBox.classList.add("hidden");

document.querySelector("#searchBtn").onclick = () => {
  searchText = document.querySelector("#searchInput").value;
  render();
};
document.querySelector("#clearBtn").onclick = () => {
  document.querySelector("#searchInput").value = "";
  searchText = "";
  render();
};
document.querySelector("#sortToggle").onchange = e => {
  sortOn = e.target.checked;
  render();
};
document.querySelector("#countBtn").onclick = () => {
  // reduce — додаємо кредити всіх банків в одне число
  const sum = banks.reduce((total, b) => total + b.loans, 0);
  document.querySelector("#totalLoans").textContent = sum.toLocaleString("uk-UA");
};

render();  // перший показ