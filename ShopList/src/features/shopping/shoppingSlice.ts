
import { createSlice, nanoid, PayloadAction } from '@reduxjs/toolkit';
import { ShoppingItem, ShoppingState, ShoppingCategory } from '../../types/shopping';

const initialState: ShoppingState = {
  items: [],
};

const shoppingSlice = createSlice({
  name: 'shopping',
  initialState,
  reducers: {
    addItem: {
      prepare(data: {
        name: string;
        quantity: number;
        category: ShoppingCategory;
      }) {
        return {
          payload: {
            id: nanoid(),
            name: data.name.trim(),
            quantity: data.quantity,
            category: data.category,
            purchased: false,
            createdAt: new Date().toISOString(),
          } as ShoppingItem,
        };
      },
      reducer(state, action: PayloadAction<ShoppingItem>) {
        state.items.unshift(action.payload);
      },
    },
    updateItem(state, action: PayloadAction<{
  id: string;
  name: string;
  quantity: number;
}>) {
  const item = state.items.find(
    item => item.id === action.payload.id
  );

  if (item) {
    item.name = action.payload.name;
    item.quantity = action.payload.quantity;
  }
},

    toggleItem(state, action: PayloadAction<string>) {
      const item = state.items.find(i => i.id === action.payload);
      if (item) item.purchased = !item.purchased;
    },

    deleteItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter(i => i.id !== action.payload);
    },

    clearPurchased(state) {
      state.items = state.items.filter(i => !i.purchased);
    },

    clearAllItems(state) {
      state.items = [];
    },
  },
});

export const {
  addItem,
    updateItem,
  toggleItem,
  deleteItem,
  clearPurchased,
  clearAllItems,
} = shoppingSlice.actions;

export default shoppingSlice.reducer;
