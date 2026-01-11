import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/api";

export const verifyCart = createAsyncThunk(
  "cart/verify",
  async (items, { rejectWithValue }) => {
    try {
      const response = await api.post("/cart/verify", { items });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Verification failed"
      );
    }
  }
);

export const initiateCheckout = createAsyncThunk(
  "cart/initiateCheckout",
  async ({ items, total }, { rejectWithValue }) => {
    try {
      const res = await api.post("/checkout/initiate", { items, total });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Initiate failed");
    }
  }
);

export const confirmPayment = createAsyncThunk(
  "cart/confirmPayment",
  async ({ checkoutSessionId }, { rejectWithValue }) => {
    try {
      const res = await api.post("/checkout/confirm-payment", {
        checkoutSessionId,
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Payment failed");
    }
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    isLoading: false,
    error: null,
    checkoutData: null,
    checkoutSession: null,
  },
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find((item) => item.id === id);

      if (item && quantity > 0) {
        item.quantity = quantity;
      }
    },
    clearCart: (state) => {
      state.items = [];
      state.checkoutData = null;
    },
    clearCheckoutData: (state) => {
      state.checkoutData = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(verifyCart.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(verifyCart.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(verifyCart.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(initiateCheckout.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(initiateCheckout.fulfilled, (state, action) => {
        state.isLoading = false;
        state.checkoutSession = action.payload;
      })
      .addCase(initiateCheckout.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      .addCase(confirmPayment.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(confirmPayment.fulfilled, (state, action) => {
        state.isLoading = false;
        state.checkoutData = action.payload;
      })
      .addCase(confirmPayment.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  clearCheckoutData,
} = cartSlice.actions;

export default cartSlice.reducer;

export const selectCartItems = (state) => state.cart.items;
export const selectCartTotal = (state) =>
  state.cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
export const selectCartItemsCount = (state) =>
  state.cart.items.reduce((count, item) => count + item.quantity, 0);
