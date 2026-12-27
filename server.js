const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;
const FILE = "banks.json";   

app.use(express.json());              
app.use(express.static("public"));    

const defaults = [
  { id: 1, name: "ПриватБанк", clients: 20000000, loans: 1500000, updated: Date.now() },
  { id: 2, name: "Монобанк",   clients: 9000000,  loans: 800000,  updated: Date.now() },
  { id: 3, name: "Ощадбанк",   clients: 12000000, loans: 600000,  updated: Date.now() },
  { id: 4, name: "Райффайзен", clients: 3000000,  loans: 400000,  updated: Date.now() },
  { id: 5, name: "Укрсиббанк", clients: 2000000,  loans: 250000,  updated: Date.now() }
];

function loadBanks() {
  if (!fs.existsSync(FILE)) saveBanks(defaults);       // перший запуск
  return JSON.parse(fs.readFileSync(FILE, "utf-8"));
}
function saveBanks(list) {
  fs.writeFileSync(FILE, JSON.stringify(list, null, 2));
}

function validate(body) {
  const { name, clients, loans } = body;
  if (typeof name !== "string" || name.trim().length < 2) return "Name must have at least 2 characters.";
  if (!Number.isInteger(clients) || clients < 1) return "Clients must be a whole number ≥ 1.";
  if (!Number.isInteger(loans) || loans < 1) return "Loans must be a whole number ≥ 1.";
  return "";
}

function findBanks(query) {
  const search = String(query.search || "").trim().toLowerCase();   
  const result = loadBanks().filter(b => b.name.toLowerCase().includes(search));   
  if (query.sort === "clients") {
    result.sort((a, b) => b.clients - a.clients);                   
  }
  return result;
}

app.get("/api/banks", (req, res) => {
  res.json(findBanks(req.query));
});

app.get("/api/banks/total", (req, res) => {
  const totalLoans = findBanks(req.query).reduce((sum, b) => sum + b.loans, 0);
  res.json({ totalLoans });
});

app.get("/api/banks/:id", (req, res) => {
  const bank = loadBanks().find(b => b.id === Number(req.params.id));
  if (!bank) return res.status(404).json({ error: "Bank not found." });
  res.json(bank);
});

app.post("/api/banks", (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json({ error });

  const banks = loadBanks();
  const bank = {
    id: Date.now(),
    name: req.body.name.trim(),
    clients: req.body.clients,
    loans: req.body.loans,
    updated: Date.now()
  };
  banks.push(bank);
  saveBanks(banks);
  res.status(201).json(bank);         
});

app.put("/api/banks/:id", (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json({ error });

  const banks = loadBanks();
  const bank = banks.find(b => b.id === Number(req.params.id));
  if (!bank) return res.status(404).json({ error: "Bank not found." });

  bank.name = req.body.name.trim();
  bank.clients = req.body.clients;
  bank.loans = req.body.loans;
  bank.updated = Date.now();
  saveBanks(banks);
  res.json(bank);
});

app.delete("/api/banks/:id", (req, res) => {
  const banks = loadBanks();
  const left = banks.filter(b => b.id !== Number(req.params.id));
  if (left.length === banks.length) return res.status(404).json({ error: "Bank not found." });
  saveBanks(left);
  res.sendStatus(204);                 
});

app.listen(PORT, () => console.log(`Server started: http://localhost:${PORT}`));