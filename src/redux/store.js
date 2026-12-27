import { legacy_createStore as createStore } from "redux";
import rootReducer from "./reducers";

const STORAGE_KEY = "bank-cart";   // під цією назвою кошик зберігається в браузері

// Читаємо збережений кошик із localStorage (якщо він там є)
function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : undefined;   // undefined — тоді візьметься initialState
  } catch (error) {
    return undefined;
  }
}

// Другий параметр createStore — початковий стан (те, що збереглося раніше)
const store = createStore(rootReducer, loadState());

// Після КОЖНОЇ зміни стану записуємо його в localStorage
store.subscribe(() => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store.getState()));
  } catch (error) {
    // якщо localStorage недоступний — просто нічого не робимо
  }
});

export default store;