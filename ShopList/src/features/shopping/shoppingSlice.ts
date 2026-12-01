
import { createSlice, PayloadAction, nanoid } from '@reduxjs/toolkit';
import { ShoppingItem, ShoppingState } from '../../types/shopping';

const initialState: ShoppingState = {
  items: [],
};

interface AddItemPayload {
  name: string;
  quantity: number;
  category: ShoppingItem['category'];
}

interface UpdateItemPayload {
  id: string;
  name: string;
  quantity: number;
  category: ShoppingItem['category'];
}

const shoppingSlice = createSlice({
  name: 'shopping',
  initialState,
  reducers: {
    addItem: {
      reducer: (state, action: PayloadAction<ShoppingItem>) => {
        state.items.unshift(action.payload);
      },
      prepare: (item: AddItemPayload) => ({
        payload: {
          id: nanoid(),
          name: item.name.trim(),
          quantity: item.quantity,
          category: item.category,
          purchased: false,
          createdAt: new Date().toISOString(),
        },
      }),
    },

    updateItem: (state, action: PayloadAction<UpdateItemPayload>) => {
      const item = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (item) {
        item.name = action.payload.name.trim();
        item.quantity = action.payload.quantity;
        item.category = action.payload.category;
      }
    },

    deleteItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    toggleItem: (state, action: PayloadAction<string>) => {
      const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (item) {
        item.purchased = !item.purchased;
      }
    },

    clearPurchased: (state) => {
      state.items = state.items.filter(
        (item) => !item.purchased
      );
    },

    clearAllItems: (state) => {
      state.items = [];
    },
  },
});

export const {
  addItem,
  updateItem,
  deleteItem,
  toggleItem,
  clearPurchased,
  clearAllItems,
} = shoppingSlice.actions;

export default shoppingSlice.reducer;
