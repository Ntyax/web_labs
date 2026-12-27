import { Link } from "react-router-dom";
import NavTabs from "./NavTabs";
import SearchBar from "./SearchBar";

function Header() {
  return (
    <header className="header">
      <div className="nav-left">
        <Link to="/" className="logo">My Bank</Link>
        <NavTabs />
      </div>
      <SearchBar />
    </header>
  );
}

export default Header;
