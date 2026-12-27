import BankCard from "./BankCard";

// Сітка карток: для кожного банку з масиву робимо свій BankCard
function BankList({ banks }) {
  return (
    <main className="bank-list">
      {banks.map(bank => (
        <BankCard key={bank.id} bank={bank} />
      ))}
    </main>
  );
}

export default BankList;
