// Вкладки навігації
const tabs = ["My Banks", "Create Bank"];

function NavTabs() {
  return (
    <nav className="nav-tabs">
      {tabs.map((tab, index) => (
        // перша вкладка активна (виділена)
        <span key={tab} className={index === 0 ? "tab active" : "tab"}>
          {tab}
        </span>
      ))}
    </nav>
  );
}

export default NavTabs;
