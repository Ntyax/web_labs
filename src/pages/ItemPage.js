import { useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import LinkButton from "../components/ui/LinkButton";
import PrimaryButton from "../components/ui/PrimaryButton";
import Select from "../components/ui/Select";
import Loader from "../components/ui/Loader";
import useFetch from "../hooks/useFetch";
import { getBank } from "../api/banksApi";
import { addToCart } from "../redux/actions";
import { selectCartItems } from "../redux/selectors";

const variantOptions = [
  { value: "Regular", label: "Regular client" },
  { value: "VIP", label: "VIP client" }
];

function ItemPage() {
  const { id } = useParams();
  const dispatch = useDispatch();                // dispatch — "відправник" дій у Redux
  const cartItems = useSelector(selectCartItems); // усі товари з кошика
  const [variant, setVariant] = useState("Regular"); // вибраний тип клієнта

  // GET /banks/:id — завантажуємо один банк із сервера
  const { data: bank, loading, error } = useFetch(() => getBank(id), [id]);

  if (loading) {
    return <div className="page"><Loader /></div>;
  }

  if (error) {
    return (
      <div className="page not-found">
        <h1>Oops!</h1>
        <p>{error}</p>
        <LinkButton to="/catalog">Back to catalog</LinkButton>
      </div>
    );
  }

  const loansPerClient = (bank.loans / bank.clients).toFixed(2);
  const inCart = cartItems.find(item => item.cartId === `${bank.id}-${variant}`);   // чи є така позиція в кошику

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

        <div className="variant-select">
          <Select
            label="Client type"
            options={variantOptions}
            value={variant}
            onChange={event => setVariant(event.target.value)}
          />
        </div>

        <div className="item-actions">
          {/* Дія "Додати до кошика" іде через Redux: передаємо банк і вибраний тип клієнта */}
          <PrimaryButton onClick={() => dispatch(addToCart(bank, variant))}>Add to cart</PrimaryButton>
          <LinkButton to="/catalog">Back to catalog</LinkButton>
        </div>

        {inCart && (
          <p className="in-cart">
            In your cart ({variant}): <b>{inCart.quantity}</b> · <LinkButton to="/cart">Go to cart</LinkButton>
          </p>
        )}
      </div>
    </div>
  );
}

export default ItemPage;