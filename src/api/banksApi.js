import axios from "axios";

// Один "налаштований" axios: адреса сервера вказана тільки тут
const api = axios.create({
  baseURL: "http://localhost:5000/api"
});

// Перетворює фільтри з додатку на параметри адреси.
// Значення за замовчуванням (all, 0, false) не передаємо — axios пропускає undefined.
function toParams(filters = {}) {
  return {
    search: filters.search ? filters.search.trim() : undefined,
    type: filters.type && filters.type !== "all" ? filters.type : undefined,
    minClients: filters.minClients && filters.minClients !== "0" ? filters.minClients : undefined,
    sort: filters.topFirst ? "clients" : undefined
  };
}

// Витягує зрозумілий текст помилки
export function getErrorMessage(error) {
  return (
    error.response?.data?.error ||
    "Cannot connect to the server. Is the backend running?"
  );
}

// GET /banks?search=...&type=...      — список банків (з пошуком і фільтрами)
export const getBanks = (filters) =>
  api.get("/banks", { params: toParams(filters) }).then(res => res.data);

// GET /banks/:id                      — один банк
export const getBank = (id) =>
  api.get(`/banks/${id}`).then(res => res.data);

// GET /banks/total?...                — сума кредитів знайдених банків
export const getTotalLoans = (filters) =>
  api.get("/banks/total", { params: toParams(filters) }).then(res => res.data);

// DELETE /banks/:id                   — видалити банк
export const deleteBank = (id) =>
  api.delete(`/banks/${id}`).then(res => res.data);

// POST і PUT — для створення та редагування (знадобляться в наступних роботах)
export const createBank = (bank) =>
  api.post("/banks", bank).then(res => res.data);

export const updateBank = (id, bank) =>
  api.put(`/banks/${id}`, bank).then(res => res.data);
