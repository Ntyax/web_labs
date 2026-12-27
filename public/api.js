const API = "/api/banks";

async function request(url, options) {
  const res = await fetch(url, options);
  const data = res.status === 204 ? null : await res.json();   
  if (!res.ok) throw new Error(data.error || "Server error");  
  return data;
}


const jsonHeaders = { "Content-Type": "application/json" };

function queryString(search, sort) {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (sort) params.set("sort", "clients");
  const text = params.toString();
  return text ? "?" + text : "";
}

const getBanks = (search, sort) => request(API + queryString(search, sort));
const getTotalLoans = search => request(`${API}/total` + queryString(search, false));

const getBank    = id         => request(`${API}/${id}`);
const createBank = bank       => request(API, { method: "POST", headers: jsonHeaders, body: JSON.stringify(bank) });
const updateBank = (id, bank) => request(`${API}/${id}`, { method: "PUT", headers: jsonHeaders, body: JSON.stringify(bank) });
const deleteBank = id         => request(`${API}/${id}`, { method: "DELETE" });