import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

// Спільний каркас: шапка зверху, футер знизу, а посередині змінюється сторінка
function Layout() {
  return (
    <div className="app">
      <Header />
      <div className="content">
        <Outlet />   {/* сюди React Router підставляє поточну сторінку */}
      </div>
      <Footer />
    </div>
  );
}

export default Layout;
