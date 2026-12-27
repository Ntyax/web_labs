import { createContext, useContext, useMemo, useState } from "react";

const FilterContext = createContext(null);

export function FilterProvider({ children }) {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [minClients, setMinClients] = useState("0");
  const [topFirst, setTopFirst] = useState(false);

  // Усі фільтри одним об'єктом. useMemo: новий об'єкт лише коли щось змінилось.
  const filters = useMemo(
    () => ({ search, type, minClients, topFirst }),
    [search, type, minClients, topFirst]
  );

  function resetFilters() {
    setType("all");
    setMinClients("0");
    setTopFirst(false);
  }

  const value = {
    filters,
    setSearch, setType, setMinClients, setTopFirst,
    resetFilters
  };

  return <FilterContext.Provider value={value}>{children}</FilterContext.Provider>;
}

export function useFilters() {
  return useContext(FilterContext);
}
