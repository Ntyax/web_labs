import Sidebar from "../components/Sidebar";
import BankList from "../components/BankList";
import Loader from "../components/ui/Loader";
import ErrorMessage from "../components/ui/ErrorMessage";
import useFetch from "../hooks/useFetch";
import { useFilters } from "../context/FilterContext";
import { getBanks, deleteBank, getErrorMessage } from "../api/banksApi";

function CatalogPage() {
  const { filters } = useFilters();

  // Кожного разу, коли змінюється filters, робиться новий GET-запит
  const { data: banks, loading, error, setData } = useFetch(
    () => getBanks(filters),
    [filters]
  );

  // Remove: DELETE-запит, потім прибираємо картку зі стану
  async function handleRemove(id) {
    try {
      await deleteBank(id);
      setData(prev => prev.filter(bank => bank.id !== id));
    } catch (err) {
      alert(getErrorMessage(err));
    }
  }

  return (
    <div className="layout">
      <Sidebar />
      <div className="catalog-main">
        {loading && <Loader />}
        {error && <ErrorMessage message={error} />}
        {!loading && !error && (
          <>
            <p className="results">Found: {banks.length}</p>
            <BankList banks={banks} onRemove={handleRemove} />
          </>
        )}
      </div>
    </div>
  );
}

export default CatalogPage;
