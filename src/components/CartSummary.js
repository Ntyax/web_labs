import { useDispatch, useSelector } from "react-redux";
import OutlineButton from "./ui/OutlineButton";
import { clearCart } from "../redux/actions";
import { selectCartCount, selectCartClients, selectCartLoans } from "../redux/selectors";

// Підсумок кошика: усе рахується зі сховища через useSelector
function CartSummary() {
  const dispatch = useDispatch();
  const count = useSelector(selectCartCount);
  const clients = useSelector(selectCartClients);
  const loans = useSelector(selectCartLoans);

  return (
    <div className="cart-summary">
      <h2>Summary</h2>
      <dl className="detail-list">
        <dt>Items in cart</dt><dd className="summary-count">{count}</dd>
        <dt>Total clients</dt><dd className="summary-clients">{clients.toLocaleString("uk-UA")}</dd>
        <dt>Total loans</dt><dd className="summary-loans">{loans.toLocaleString("uk-UA")}</dd>
      </dl>
      <OutlineButton color="red" onClick={() => dispatch(clearCart())}>Clear cart</OutlineButton>
    </div>
  );
}

export default CartSummary;
