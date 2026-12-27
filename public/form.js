const form = document.querySelector("#bankForm");
const modal = document.querySelector("#modal");
const mode = document.body.dataset.mode;   // create або edit
let editingId = null;

function showModal(title, text, ok = false) {
  document.querySelector("#modalTitle").textContent = title;
  document.querySelector("#modalText").textContent = text;
  document.querySelector("#modalBox").classList.toggle("ok", ok);
  modal.classList.remove("hidden");
}
document.querySelector("#modalClose").onclick = () => modal.classList.add("hidden");

async function loadBankForEdit() {
  editingId = Number(new URLSearchParams(location.search).get("id"));
  try {
    const bank = await getBank(editingId);     
    document.querySelector("#fName").value = bank.name;
    document.querySelector("#fClients").value = bank.clients;
    document.querySelector("#fLoans").value = bank.loans;
  } catch (err) {
    showModal("Oh snap!", err.message);
  }
}
if (mode === "edit") loadBankForEdit();

form.addEventListener("submit", async e => {
  e.preventDefault();

  for (const input of form.querySelectorAll("input")) {
    if (!input.checkValidity()) {
      const label = input.parentElement.firstChild.textContent.trim();
      showModal("Oh snap!", label + ": " + input.validationMessage);
      input.focus();
      return;
    }
  }

  const bank = {
    name: document.querySelector("#fName").value.trim(),
    clients: Number(document.querySelector("#fClients").value),
    loans: Number(document.querySelector("#fLoans").value)
  };

  if (bank.loans > bank.clients * 100) {
    showModal("Oh snap!", "Too many loans for this number of clients.");
    return;
  }

  try {
    if (mode === "create") {
      await createBank(bank);                  
      showModal("Success!", `Bank "${bank.name}" created.`, true);
      form.reset();
    } else {
      await updateBank(editingId, bank);       
      showModal("Success!", `Bank "${bank.name}" was updated.`, true);
    }
  } catch (err) {
    showModal("Oh snap!", err.message);        
  }
});
