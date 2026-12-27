import ActionButton from "./ui/ActionButton";
import LinkButton from "./ui/LinkButton";
import { useBanks } from "../context/BankContext";

function BankCard({ bank }) {
  const { id, name, type, clients, loans, updated } = bank;
  const { removeBank } = useBanks();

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
        <ActionButton variant="remove" onClick={() => removeBank(id)}>Remove</ActionButton>
      </div>
    </div>
  );
}

export default BankCard;
