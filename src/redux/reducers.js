import { combineReducers } from "redux";
import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  INCREASE_QUANTITY,
  DECREASE_QUANTITY,
  CLEAR_CART
} from "./actionTypes";

// Початковий стан кошика: порожній список.
// Кожен елемент: дані банку + quantity (скільки разів додали)
const initialState = {
  items: []
};

// Reducer — чиста функція: (старий стан, дія) => НОВИЙ стан.
// Стан НІКОЛИ не змінюємо напряму, завжди повертаємо новий об'єкт/масив.
function cartReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_TO_CART: {
      const item = action.payload;                      // банк + variant ("Regular" або "VIP")
      const cartId = `${item.id}-${item.variant}`;      // унікальний ключ позиції в кошику
      const exists = state.items.some(i => i.cartId === cartId);

      if (exists) {
        // така сама позиція (той самий банк І той самий тип клієнта): збільшуємо кількість
        return {
          ...state,
          items: state.items.map(i =>
            i.cartId === cartId ? { ...i, quantity: i.quantity + 1 } : i
          )
        };
      }
      // нова позиція (інший банк або інший тип клієнта)
      return { ...state, items: [...state.items, { ...item, cartId, quantity: 1 }] };
    }

    case REMOVE_FROM_CART:
      return {
        ...state,
        items: state.items.filter(i => i.cartId !== action.payload)
      };

    case INCREASE_QUANTITY:
      return {
        ...state,
        items: state.items.map(i =>
          i.cartId === action.payload ? { ...i, quantity: i.quantity + 1 } : i
        )
      };

    case DECREASE_QUANTITY:
      return {
        ...state,
        items: state.items
          .map(i =>
            i.cartId === action.payload ? { ...i, quantity: i.quantity - 1 } : i
          )
          .filter(i => i.quantity > 0)   // кількість 0 — прибираємо з кошика
      };

    case CLEAR_CART:
      return { ...state, items: [] };

    default:
      return state;   // невідома дія — стан не змінюється
  }
}

// Кореневий reducer: тут можна об'єднувати кілька частин стану
const rootReducer = combineReducers({
  cart: cartReducer
});

export default rootReducer;