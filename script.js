let banks = loadBanks();   // дані беремо зі спільного файлу data.js
let searchText = "";       // що шукаємо
let sortOn = false;        // чи ввімкнене сортування
const list = document.querySelector("#list");
const totalEl = document.querySelector("#totalLoans");

function timeAgo(ts) {
  const min = Math.floor((Date.now() - ts) / 60000);
  return min < 1 ? "just now" : min + " mins ago";
}

// Банки, які зараз показані: пошук + (за потреби) сортування.
function getVisibleBanks() {
  // filter — пошук за назвою 
  let result = banks.filter(b => b.name.toLowerCase().includes(searchText.toLowerCase()));
  // sort — від найбільшої кількості клієнтів
  if (sortOn) result = [...result].sort((a, b) => b.clients - a.clients);
  return result;
}

function render() {
  const result = getVisibleBanks();

  list.innerHTML = "";
  // map — робимо HTML для кожного банку, insertAdjacentHTML — вставляємо в список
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
          <a href="edit.html?id=${b.id}"><button class="edit">Edit</button></a>
          <button class="remove" onclick="removeBank(${b.id})">Remove</button>
        </div>
      </div>`);
  });
  if (result.length === 0) list.insertAdjacentHTML("beforeend", "<p>Nothing found</p>");
}

function removeBank(id) {
  banks = banks.filter(b => b.id !== id);   // залишаємо всіх, крім видаленого
  saveBanks(banks);
  totalEl.textContent = "—";
  render();
}

document.querySelector("#searchBtn").onclick = () => {
  // trim прибирає пробіли на початку і в кінці"
  searchText = document.querySelector("#searchInput").value.trim();
  totalEl.textContent = "—";   // старий підрахунок вже неактуальний
  render();
};
document.querySelector("#clearBtn").onclick = () => {
  document.querySelector("#searchInput").value = "";
  searchText = "";
  totalEl.textContent = "—";
  render();
};
document.querySelector("#sortToggle").onchange = e => {
  sortOn = e.target.checked;
  render();
};
document.querySelector("#countBtn").onclick = () => {
  // reduce додаємо кредити лише тих банків, що зараз знайдені
  const sum = getVisibleBanks().reduce((total, b) => total + b.loans, 0);
  totalEl.textContent = sum.toLocaleString("uk-UA");
};

render();  // перший показ