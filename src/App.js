import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import BankList from "./components/BankList";
import Footer from "./components/Footer";
import banks from "./data/banks";

// Головний компонент: збирає сторінку з інших компонентів
function App() {
  return (
    <div className="app">
      <Header />
      <div className="layout">
        <Sidebar />
        <BankList banks={banks} />
      </div>
      <Footer />
    </div>
  );
}

export default App;
