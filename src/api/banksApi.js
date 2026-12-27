import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api"
});

function toParams(filters = {}) {
  return {
    search: filters.search ? filters.search.trim() : undefined,
    type: filters.type && filters.type !== "all" ? filters.type : undefined,
    minClients: filters.minClients && filters.minClients !== "0" ? filters.minClients : undefined,
    sort: filters.topFirst ? "clients" : undefined
  };
}

export function getErrorMessage(error) {
  return (
    error.response?.data?.error ||
    "Cannot connect to the server. Is the backend running?"
  );
}

export const getBanks = (filters) =>
  api.get("/banks", { params: toParams(filters) }).then(res => res.data);

export const getBank = (id) =>
  api.get(`/banks/${id}`).then(res => res.data);

export const getTotalLoans = (filters) =>
  api.get("/banks/total", { params: toParams(filters) }).then(res => res.data);

export const deleteBank = (id) =>
  api.delete(`/banks/${id}`).then(res => res.data);

export const createBank = (bank) =>
  api.post("/banks", bank).then(res => res.data);

export const updateBank = (id, bank) =>
  api.put(`/banks/${id}`, bank).then(res => res.data);
