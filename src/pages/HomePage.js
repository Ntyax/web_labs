import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PrimaryButton from "../components/ui/PrimaryButton";
import OutlineButton from "../components/ui/OutlineButton";
import Loader from "../components/ui/Loader";
import ErrorMessage from "../components/ui/ErrorMessage";
import BankList from "../components/BankList";
import useFetch from "../hooks/useFetch";
import { getBanks } from "../api/banksApi";

const STEP = 3;

function HomePage() {
  const navigate = useNavigate();
  const [count, setCount] = useState(STEP);

  // GET-запит усіх банків (без фільтрів) при відкритті сторінки
  const { data: banks, loading, error } = useFetch(() => getBanks(), []);

  return (
    <div className="page">
      <section className="hero">
        <h1>Welcome to My Bank</h1>
        <p>Compare the biggest banks by clients and issued loans in one place.</p>
        <PrimaryButton onClick={() => navigate("/catalog")}>Go to catalog</PrimaryButton>
      </section>

      <h2 className="page-title">Popular banks</h2>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}

      {!loading && !error && (
        <>
          <BankList banks={banks.slice(0, count)} />
          <div className="view-more-row">
            {count >= banks.length ? (
              <OutlineButton color="blue" onClick={() => setCount(STEP)}>Show less</OutlineButton>
            ) : (
              <PrimaryButton onClick={() => setCount(count + STEP)}>View more</PrimaryButton>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default HomePage;
