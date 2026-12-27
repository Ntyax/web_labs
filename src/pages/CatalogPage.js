import Sidebar from "../components/Sidebar";
import BankList from "../components/BankList";
import { useBanks } from "../context/BankContext";

function CatalogPage() {
  const { visibleBanks, banks } = useBanks();

  return (
    <div className="layout">
      <Sidebar />
      <div className="catalog-main">
        <p className="results">Found: {visibleBanks.length} of {banks.length}</p>
        <BankList banks={visibleBanks} />
      </div>
    </div>
  );
}

export default CatalogPage;
