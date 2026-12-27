// Початкові дані. Нові поля: type (тип банку) і description (опис)
const banks = [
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

export default banks;
