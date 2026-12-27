import { NavLink } from "react-router-dom";

const tabs = [
  { to: "/", label: "Home" },
  { to: "/catalog", label: "Catalog" }
];

function NavTabs() {
  return (
    <nav className="nav-tabs">
      {tabs.map(tab => (
        // NavLink — це посилання, яке саме знає, чи воно зараз активне (isActive)
        <NavLink
          key={tab.to}
          to={tab.to}
          end
          className={({ isActive }) => (isActive ? "tab active" : "tab")}
        >
          {tab.label}
        </NavLink>
      ))}
    </nav>
  );
}

export default NavTabs;
