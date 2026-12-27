import { useSelector } from "react-redux";
import CartItem from "../components/CartItem";
import CartSummary from "../components/CartSummary";
import LinkButton from "../components/ui/LinkButton";
import { selectCartItems } from "../redux/selectors";

function CartPage() {
  // Усі товари беремо зі сховища Redux
  const items = useSelector(selectCartItems);

  if (items.length === 0) {
    return (
      <div className="page not-found">
        <h1>Your cart is empty</h1>
        <p>Open a bank page and press "Add to cart".</p>
        <LinkButton to="/catalog">Go to catalog</LinkButton>
      </div>
    );
  }

  return (
    <div className="page cart-page">
      <h1>Cart</h1>
      <div className="cart-layout">
        <div className="cart-list">
          {items.map(item => (
            <CartItem key={item.cartId} item={item} />
          ))}
        </div>
        <CartSummary />
      </div>
    </div>
  );
}

export default CartPage;