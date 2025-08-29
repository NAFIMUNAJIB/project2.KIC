import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as transactionAPI from "./transactionAPI";

// Async thunks
export const fetchTransactions = createAsyncThunk("transactions/fetchTransactions", async (userId) => {
  const response = await transactionAPI.getTransactions(userId);
  return response;
});

export const addTransaction = createAsyncThunk("transactions/addTransaction", async (transactionData) => {
  const response = await transactionAPI.createTransaction(transactionData);
  return response;
});

export const updateTransaction = createAsyncThunk("transactions/updateTransaction", async ({ id, data }) => {
  const response = await transactionAPI.updateTransaction(id, data);
  return response;
});

export const deleteTransaction = createAsyncThunk("transactions/deleteTransaction", async (id) => {
  await transactionAPI.deleteTransaction(id);
  return id;
});

const transactionSlice = createSlice({
  name: "transactions",
  initialState: {
    items: [],
    loading: false,
    error: null,
    filter: {
      category: "all",
      dateRange: "all",
      type: "all",
    },
  },
  reducers: {
    setFilter: (state, action) => {
      state.filter = { ...state.filter, ...action.payload };
    },
    toggleStar: (state, action) => {
      const transaction = state.items.find((item) => item.id === action.payload);
      if (transaction) {
        transaction.starred = !transaction.starred;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTransactions.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addTransaction.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateTransaction.fulfilled, (state, action) => {
        const index = state.items.findIndex((item) => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(deleteTransaction.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      });
  },
});

export const { setFilter, toggleStar } = transactionSlice.actions;
export default transactionSlice.reducer;
