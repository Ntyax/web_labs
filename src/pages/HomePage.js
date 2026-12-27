import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PrimaryButton from "../components/ui/PrimaryButton";
import OutlineButton from "../components/ui/OutlineButton";
import BankList from "../components/BankList";
import { useBanks } from "../context/BankContext";

const STEP = 3;   // скільки банків додає кожне натискання

function HomePage() {
  const { banks } = useBanks();
  const navigate = useNavigate();
  const [count, setCount] = useState(STEP);   // скільки банків показано зараз

  const allShown = count >= banks.length;

  return (
    <div className="page">
      <section className="hero">
        <h1>Welcome to My Bank</h1>
        <p>Compare the biggest banks by clients and issued loans in one place.</p>
        <PrimaryButton onClick={() => navigate("/catalog")}>Go to catalog</PrimaryButton>
      </section>

      <h2 className="page-title">Popular banks</h2>
      <BankList banks={banks.slice(0, count)} />

      <div className="view-more-row">
        {allShown ? (
          <OutlineButton color="blue" onClick={() => setCount(STEP)}>Show less</OutlineButton>
        ) : (
          <PrimaryButton onClick={() => setCount(count + STEP)}>View more</PrimaryButton>
        )}
      </div>
    </div>
  );
}

export default HomePage;
