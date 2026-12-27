let banks = [];            
let searchText = "";       
let sortOn = false;        
const list = document.querySelector("#list");
const totalEl = document.querySelector("#totalLoans");

function timeAgo(ts) {
  const min = Math.floor((Date.now() - ts) / 60000);
  return min < 1 ? "just now" : min + " mins ago";
}

function render() {
  list.innerHTML = "";
  banks.map(b => {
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
  if (banks.length === 0) list.insertAdjacentHTML("beforeend", "<p>Nothing found</p>");
}

async function loadFromServer() {
  try {
    banks = await getBanks(searchText, sortOn);   
    render();
  } catch (err) {
    list.innerHTML = "<p>Cannot connect to the server. Is it running?</p>";
  }
}

async function removeBank(id) {
  try {
    await deleteBank(id);                
    totalEl.textContent = "—";
    await loadFromServer();              
  } catch (err) {
    alert(err.message);
  }
}

document.querySelector("#searchBtn").onclick = () => {
  searchText = document.querySelector("#searchInput").value.trim();
  totalEl.textContent = "—";
  loadFromServer();
};
document.querySelector("#clearBtn").onclick = () => {
  document.querySelector("#searchInput").value = "";
  searchText = "";
  totalEl.textContent = "—";
  loadFromServer();
};
document.querySelector("#sortToggle").onchange = e => {
  sortOn = e.target.checked;
  loadFromServer();
};
document.querySelector("#countBtn").onclick = async () => {
  try {
    const { totalLoans } = await getTotalLoans(searchText);   
    totalEl.textContent = totalLoans.toLocaleString("uk-UA");
  } catch (err) {
    alert(err.message);
  }
};

loadFromServer();   