import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProducts = createAsyncThunk(
    "products/fetch",
    async ({ limit, skip }) => {
        const res = await axios.get(
            `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
        );
        return res.data;
    }
);

export const fetchByCategory = createAsyncThunk(
    "products/category",
    async (category) => {
        const res = await axios.get(
            `https://dummyjson.com/products/category/${category}`
        );
        return res.data.products;
    }
);

const productSlice = createSlice({
    name: "products",
    initialState: { list: [], total: 0, loading: false },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.list = action.payload.products;
                state.total = action.payload.total;
            })
            .addCase(fetchByCategory.fulfilled, (state, action) => {
                state.loading = false;
                state.list = action.payload;
            });
    },
});

export default productSlice.reducer;
