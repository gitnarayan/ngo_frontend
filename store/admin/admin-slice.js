import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "@/lib/apiClient";

// create Scheme
export const createScheme = createAsyncThunk("admin/createScheme", async (data, thunkAPI) => {
	try {
		const response = await apiClient.post(`/products`, data);
		console.log(response);
		return { data: response.data, status: response.status };
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
// create Scheme
export const addDocumentName = createAsyncThunk("admin/addDocumentName", async (data, thunkAPI) => {
	try {
		const response = await apiClient.post(`/documents`, data);
		console.log(response);
		if (response.status == 201) {
			thunkAPI.dispatch(getDocumentName())
		}
		return { data: response.data, status: response.status };
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
// create Scheme
export const getDocumentName = createAsyncThunk("admin/getDocumentName", async (documentName, thunkAPI) => {
	try {
		const response = await apiClient.get(`/documents`, documentName);
		// console.log(response);
		return { data: response.data, status: response.status };
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
export const getProductList = createAsyncThunk("admin/getProductList", async (_, thunkAPI) => {
	try {
		const response = await apiClient.get(`/products`);
		// console.log(response);
		return response.data;
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});

const initialState = {
	assignedTask: { data: [], isLoading: false, error: null },
	documentName: { data: [], isLoading: false, error: null },
	productList: { data: [], isLoading: false, error: null },
};

const adminSlice = createSlice({
	name: "admin",
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(getDocumentName.pending, (state) => {
				state.documentName.isLoading = true;
				state.documentName.error = null;
			})
			.addCase(getDocumentName.fulfilled, (state, action) => {
				state.documentName.isLoading = false;
				state.documentName.error = null;
				state.documentName.data = action.payload;
			})
			.addCase(getDocumentName.rejected, (state, action) => {
				state.documentName.isLoading = false;
				state.documentName.error = action.payload;
			})

			.addCase(getProductList.pending, (state) => {
				state.productList.isLoading = true;
				state.productList.error = null;
			})
			.addCase(getProductList.fulfilled, (state, action) => {
				state.productList.isLoading = false;
				state.productList.error = null;
				state.productList.data = action.payload;
			})
			.addCase(getProductList.rejected, (state, action) => {
				state.productList.isLoading = false;
				state.productList.error = action.payload;
			})
	}
});

export default adminSlice.reducer;
