import NavTabs from "./NavTabs";
import SearchBar from "./SearchBar";

// Верхня панель: логотип + вкладки + пошук
function Header() {
  return (
    <header className="header">
      <div className="nav-left">
        <span className="logo">My Bank</span>
        <NavTabs />
      </div>
      <SearchBar />
    </header>
  );
}

export default Header;
