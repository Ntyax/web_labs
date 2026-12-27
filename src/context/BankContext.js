import { createContext, useContext, useMemo, useState } from "react";
import initialBanks from "../data/banks";

// 1. Створюємо контекст — "спільну комірку" для даних
const BankContext = createContext(null);

// 2. Provider — компонент, який ТРИМАЄ стан і ділиться ним з усіма дочірніми компонентами
export function BankProvider({ children }) {
  // useState: [значення, функція для зміни]
  const [banks, setBanks] = useState(initialBanks);   // усі банки
  const [search, setSearch] = useState("");           // текст пошуку
  const [type, setType] = useState("all");            // фільтр за типом
  const [minClients, setMinClients] = useState("0");  // фільтр за розміром (мінімум клієнтів)
  const [topFirst, setTopFirst] = useState(false);    // сортування за кількістю клієнтів

  // Банки, які треба показати зараз: пошук + фільтри + сортування.
  // useMemo перераховує список лише тоді, коли змінилось щось із масиву залежностей.
  const visibleBanks = useMemo(() => {
    const text = search.trim().toLowerCase();

    const result = banks.filter(bank => {
      // пошук за БУДЬ-ЯКОЮ текстовою властивістю: назва, тип, опис
      const matchesText = [bank.name, bank.type, bank.description]
        .join(" ")
        .toLowerCase()
        .includes(text);
      const matchesType = type === "all" || bank.type === type;
      const matchesSize = bank.clients >= Number(minClients);
      return matchesText && matchesType && matchesSize;
    });

    if (topFirst) result.sort((a, b) => b.clients - a.clients);
    return result;
  }, [banks, search, type, minClients, topFirst]);

  function resetFilters() {
    setType("all");
    setMinClients("0");
    setTopFirst(false);
  }

  // Стан не змінюємо напряму: створюємо НОВИЙ масив через filter
  function removeBank(id) {
    setBanks(prev => prev.filter(bank => bank.id !== id));
  }

  // Знайти один банк за id (id з адреси приходить рядком, тому Number)
  function getBank(id) {
    return banks.find(bank => bank.id === Number(id));
  }

  const value = {
    banks, visibleBanks,
    search, setSearch,
    type, setType,
    minClients, setMinClients,
    topFirst, setTopFirst,
    resetFilters, removeBank, getBank
  };

  return <BankContext.Provider value={value}>{children}</BankContext.Provider>;
}

// 3. Власний хук: зручний спосіб дістати дані з контексту (useContext)
export function useBanks() {
  return useContext(BankContext);
}
