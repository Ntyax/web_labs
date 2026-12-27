const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Штучна затримка відповіді (мс), щоб було видно спінер. Поставте 0, щоб вимкнути.
const DELAY_MS = process.env.DELAY_MS !== undefined ? Number(process.env.DELAY_MS) : 700;

app.use(cors());           // дозволяє React-сайту (інша адреса) звертатися до цього сервера
app.use(express.json());   // дозволяє читати JSON із тіла запиту
app.use("/api", (req, res, next) => setTimeout(next, DELAY_MS));

// ===== Дані (клас "Банк": назва, клієнти, кредити + тип і опис) =====
let banks = [
  { id: 1, name: "ПриватБанк", type: "State",   clients: 20000000, loans: 1500000, updated: "3 mins ago",
    description: "The largest Ukrainian bank by number of clients with a wide network of ATMs and terminals." },
  { id: 2, name: "Монобанк",   type: "Private", clients: 9000000,  loans: 800000,  updated: "5 mins ago",
    description: "Digital-only bank known for its mobile app and simple installment loans." },
  { id: 3, name: "Ощадбанк",   type: "State",   clients: 12000000, loans: 600000,  updated: "8 mins ago",
    description: "One of the oldest state banks with branches in almost every town of the country." },
  { id: 4, name: "Райффайзен", type: "Foreign", clients: 3000000,  loans: 400000,  updated: "10 mins ago",
    description: "Part of an Austrian banking group that focuses on retail and corporate customers." },
  { id: 5, name: "Укрсиббанк", type: "Foreign", clients: 2000000,  loans: 250000,  updated: "12 mins ago",
    description: "Ukrainian bank that belongs to the BNP Paribas international group." },
  { id: 6, name: "Альфа-Банк", type: "Private", clients: 4500000,  loans: 320000,  updated: "15 mins ago",
    description: "Private bank offering consumer loans, deposits and business services." },
  { id: 7, name: "ПУМБ",       type: "Private", clients: 1800000,  loans: 210000,  updated: "20 mins ago",
    description: "Private bank with a strong focus on small and medium business." },
  { id: 8, name: "Креді Агріколь", type: "Foreign", clients: 1200000, loans: 150000, updated: "25 mins ago",
    description: "Subsidiary of a French banking group, popular among agricultural companies." }
];

// Пошук + фільтри + сортування. query — параметри з адреси:
// ?search=при&type=Foreign&minClients=5000000&sort=clients
function findBanks(query) {
  const search = String(query.search || "").trim().toLowerCase();
  const type = query.type || "all";
  const minClients = Number(query.minClients) || 0;

  const result = banks.filter(bank => {
    const text = [bank.name, bank.type, bank.description].join(" ").toLowerCase();
    return (
      text.includes(search) &&
      (type === "all" || bank.type === type) &&
      bank.clients >= minClients
    );
  });

  if (query.sort === "clients") result.sort((a, b) => b.clients - a.clients);
  return result;
}

// Перевірка даних; повертає текст помилки або ""
function validate(body) {
  if (typeof body.name !== "string" || body.name.trim().length < 2) return "Name must have at least 2 characters.";
  if (!Number.isInteger(body.clients) || body.clients < 1) return "Clients must be a whole number >= 1.";
  if (!Number.isInteger(body.loans) || body.loans < 1) return "Loans must be a whole number >= 1.";
  return "";
}

// ===== REST API =====

// GET /api/banks — список (з пошуком і фільтрами)
app.get("/api/banks", (req, res) => {
  res.json(findBanks(req.query));
});

// GET /api/banks/total — сума кредитів знайдених банків (стоїть ПЕРЕД :id)
app.get("/api/banks/total", (req, res) => {
  const totalLoans = findBanks(req.query).reduce((sum, bank) => sum + bank.loans, 0);
  res.json({ totalLoans });
});

// GET /api/banks/:id — один банк
app.get("/api/banks/:id", (req, res) => {
  const bank = banks.find(b => b.id === Number(req.params.id));
  if (!bank) return res.status(404).json({ error: "Bank not found." });
  res.json(bank);
});

// POST /api/banks — створити
app.post("/api/banks", (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json({ error });

  const bank = {
    id: Math.max(0, ...banks.map(b => b.id)) + 1,
    name: req.body.name.trim(),
    type: req.body.type || "Private",
    clients: req.body.clients,
    loans: req.body.loans,
    updated: "just now",
    description: req.body.description || ""
  };
  banks.push(bank);
  res.status(201).json(bank);
});

// PUT /api/banks/:id — змінити
app.put("/api/banks/:id", (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json({ error });

  const bank = banks.find(b => b.id === Number(req.params.id));
  if (!bank) return res.status(404).json({ error: "Bank not found." });

  Object.assign(bank, {
    name: req.body.name.trim(),
    type: req.body.type || bank.type,
    clients: req.body.clients,
    loans: req.body.loans,
    description: req.body.description ?? bank.description,
    updated: "just now"
  });
  res.json(bank);
});

// DELETE /api/banks/:id — видалити
app.delete("/api/banks/:id", (req, res) => {
  const before = banks.length;
  banks = banks.filter(b => b.id !== Number(req.params.id));
  if (banks.length === before) return res.status(404).json({ error: "Bank not found." });
  res.sendStatus(204);
});

app.listen(PORT, () => console.log(`API started: http://localhost:${PORT}/api/banks`));
