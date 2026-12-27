import { useParams } from "react-router-dom";
import LinkButton from "../components/ui/LinkButton";
import { useBanks } from "../context/BankContext";

function ItemPage() {
  const { id } = useParams();        
  const { getBank } = useBanks();
  const bank = getBank(id);          

  if (!bank) {
    return (
      <div className="page not-found">
        <h1>Bank not found</h1>
        <p>There is no bank with this id.</p>
        <LinkButton to="/catalog">Back to catalog</LinkButton>
      </div>
    );
  }

  const loansPerClient = (bank.loans / bank.clients).toFixed(2);

  return (
    <div className="page item-page">
      <div className="item-img">235x180</div>
      <div className="item-info">
        <h1>{bank.name}</h1>
        <p className="item-description">{bank.description}</p>
        <dl className="detail-list">
          <dt>Type</dt><dd>{bank.type}</dd>
          <dt>Clients</dt><dd>{bank.clients.toLocaleString("uk-UA")}</dd>
          <dt>Issued loans</dt><dd>{bank.loans.toLocaleString("uk-UA")}</dd>
          <dt>Loans per client</dt><dd>{loansPerClient}</dd>
          <dt>Last updated</dt><dd>{bank.updated}</dd>
        </dl>
        <LinkButton to="/catalog">Back to catalog</LinkButton>
      </div>
    </div>
  );
}

export default ItemPage;
