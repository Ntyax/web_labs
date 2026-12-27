import { useDispatch } from "react-redux";
import OutlineButton from "./ui/OutlineButton";
import ActionButton from "./ui/ActionButton";
import { increaseQuantity, decreaseQuantity, removeFromCart } from "../redux/actions";

// Один рядок кошика. Усі кнопки відправляють дії в Redux через dispatch.
function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="cart-item">
      <div className="cart-item-img">80x60</div>

      <div className="cart-item-info">
        <h3>
          {item.name}
          <span className={item.variant === "VIP" ? "variant vip" : "variant"}>
            {item.variant} client
          </span>
        </h3>
        <p>
          Type: {item.type} · Clients: {item.clients.toLocaleString("uk-UA")} · Loans:{" "}
          {item.loans.toLocaleString("uk-UA")}
        </p>
      </div>

      <div className="quantity">
        <OutlineButton color="blue" onClick={() => dispatch(decreaseQuantity(item.cartId))}>−</OutlineButton>
        <span className="quantity-value">{item.quantity}</span>
        <OutlineButton color="blue" onClick={() => dispatch(increaseQuantity(item.cartId))}>+</OutlineButton>
      </div>

      <ActionButton variant="remove" onClick={() => dispatch(removeFromCart(item.cartId))}>
        Remove
      </ActionButton>
    </div>
  );
}

export default CartItem;