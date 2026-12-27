import { useEffect, useState } from "react";
import Switch from "./ui/Switch";
import Select from "./ui/Select";
import PrimaryButton from "./ui/PrimaryButton";
import OutlineButton from "./ui/OutlineButton";
import { useBanks } from "../context/BankContext";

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
  const {
    visibleBanks, type, setType, minClients, setMinClients,
    topFirst, setTopFirst, resetFilters
  } = useBanks();

  const [total, setTotal] = useState(null);   

  useEffect(() => {
    setTotal(null);
  }, [visibleBanks]);

  function handleCount() {
    setTotal(visibleBanks.reduce((sum, bank) => sum + bank.loans, 0));
  }

  return (
    <aside className="sidebar">
      <h2>Manage banks</h2>

      <Switch
        label="Sort by the most clients"
        checked={topFirst}
        onChange={event => setTopFirst(event.target.checked)}
      />
      <Select
        label="Bank type"
        options={typeOptions}
        value={type}
        onChange={event => setType(event.target.value)}
      />
      <Select
        label="Bank size"
        options={sizeOptions}
        value={minClients}
        onChange={event => setMinClients(event.target.value)}
      />
      <OutlineButton color="red" onClick={resetFilters}>Reset filters</OutlineButton>

      <hr />

      <p className="count-title">Count total issued loans:</p>
      <PrimaryButton fullWidth onClick={handleCount}>Count</PrimaryButton>
      <p className="total-result">
        Total loans: <b>{total === null ? "—" : total.toLocaleString("uk-UA")}</b>
      </p>
    </aside>
  );
}

export default Sidebar;
