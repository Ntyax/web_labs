export const selectCartItems = (state) => state.cart.items;

export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectCartClients = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.clients * item.quantity, 0);

export const selectCartLoans = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.loans * item.quantity, 0);
