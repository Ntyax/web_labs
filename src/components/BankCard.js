import ActionButton from "./ui/ActionButton";
import LinkButton from "./ui/LinkButton";

// onRemove — необов'язковий: кнопка Remove з'являється, лише якщо його передали
function BankCard({ bank, onRemove }) {
  const { id, name, type, clients, loans, updated } = bank;

  return (
    <div className="card">
      <div className="card-img">235x180</div>
      <div className="card-body">
        <h3>{name}</h3>
        <p>Type: {type}</p>
        <p>Clients: {clients.toLocaleString("uk-UA")}</p>
        <p>Issued loans: {loans.toLocaleString("uk-UA")}</p>
        <small>Last updated {updated}</small>
      </div>
      <div className="card-buttons">
        <LinkButton to={`/catalog/${id}`}>View more</LinkButton>
        {onRemove && (
          <ActionButton variant="remove" onClick={() => onRemove(id)}>Remove</ActionButton>
        )}
      </div>
    </div>
  );
}

export default BankCard;
