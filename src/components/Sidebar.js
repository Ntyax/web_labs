import { useEffect, useState } from "react";
import Switch from "./ui/Switch";
import Select from "./ui/Select";
import PrimaryButton from "./ui/PrimaryButton";
import OutlineButton from "./ui/OutlineButton";
import { useFilters } from "../context/FilterContext";
import { getTotalLoans, getErrorMessage } from "../api/banksApi";

const typeOptions = [
  { value: "all", label: "All types" },
  { value: "State", label: "State" },
  { value: "Private", label: "Private" },
  { value: "Foreign", label: "Foreign" }
];

const sizeOptions = [
  { value: "0", label: "Any size" },
  { value: "1000000", label: "1 million+ clients" },
  { value: "5000000", label: "5 million+ clients" },
  { value: "10000000", label: "10 million+ clients" }
];

function Sidebar() {
  const { filters, setType, setMinClients, setTopFirst, resetFilters } = useFilters();

  const [total, setTotal] = useState(null);       // сума кредитів (null = ще не рахували)
  const [counting, setCounting] = useState(false); // чи йде запит

  // Фільтри змінились — старий підсумок неактуальний
  useEffect(() => {
    setTotal(null);
  }, [filters]);

  // Count: GET-запит до сервера з тими самими фільтрами
  async function handleCount() {
    setCounting(true);
    try {
      const data = await getTotalLoans(filters);
      setTotal(data.totalLoans);
    } catch (error) {
      alert(getErrorMessage(error));
    } finally {
      setCounting(false);
    }
  }

  return (
    <aside className="sidebar">
      <h2>Manage banks</h2>

      <Switch
        label="Sort by the most clients"
        checked={filters.topFirst}
        onChange={event => setTopFirst(event.target.checked)}
      />
      <Select
        label="Bank type"
        options={typeOptions}
        value={filters.type}
        onChange={event => setType(event.target.value)}
      />
      <Select
        label="Bank size"
        options={sizeOptions}
        value={filters.minClients}
        onChange={event => setMinClients(event.target.value)}
      />
      <OutlineButton color="red" onClick={resetFilters}>Reset filters</OutlineButton>

      <hr />

      <p className="count-title">Count total issued loans:</p>
      <PrimaryButton fullWidth onClick={handleCount} disabled={counting}>
        {counting ? "Counting..." : "Count"}
      </PrimaryButton>
      <p className="total-result">
        Total loans: <b>{total === null ? "—" : total.toLocaleString("uk-UA")}</b>
      </p>
    </aside>
  );
}

export default Sidebar;
