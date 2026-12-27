import BankCard from "./BankCard";

function BankList({ banks }) {
  if (banks.length === 0) {
    return <p className="empty">Nothing found. Try to change search or filters.</p>;
  }

  return (
    <section className="bank-list">
      {banks.map(bank => (
        <BankCard key={bank.id} bank={bank} />
      ))}
    </section>
  );
}

export default BankList;
