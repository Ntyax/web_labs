// Одна картка банку. Дані приходять через props (параметр bank)
function BankCard({ bank }) {
  const { name, clients, loans, updated } = bank;   // деструктуризація

  return (
    <div className="card">
      <div className="card-img">235x180</div>
      <div className="card-body">
        <h3>{name}</h3>
        <p>Clients: {clients.toLocaleString("uk-UA")}</p>
        <p>Issued loans: {loans.toLocaleString("uk-UA")}</p>
        <small>Last updated {updated}</small>
      </div>
      <div className="card-buttons">
        <button className="edit">Edit</button>
        <button className="remove">Remove</button>
      </div>
    </div>
  );
}

export default BankCard;
