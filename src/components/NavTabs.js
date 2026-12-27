import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCartCount } from "../redux/selectors";

const tabs = [
  { to: "/", label: "Home" },
  { to: "/catalog", label: "Catalog" }
];

function NavTabs() {
  // useSelector: беремо зі сховища кількість товарів у кошику.
  // Коли вона змінюється, цей компонент автоматично перемальовується.
  const cartCount = useSelector(selectCartCount);

  const getClass = ({ isActive }) => (isActive ? "tab active" : "tab");

  return (
    <nav className="nav-tabs">
      {tabs.map(tab => (
        <NavLink key={tab.to} to={tab.to} end className={getClass}>
          {tab.label}
        </NavLink>
      ))}
      <NavLink to="/cart" className={getClass}>
        Cart
        {cartCount > 0 && <span className="badge">{cartCount}</span>}
      </NavLink>
    </nav>
  );
}

export default NavTabs;
