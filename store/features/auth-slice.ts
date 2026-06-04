import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "@/lib/apiClient";
import { Role } from "@/types/types";
// Login User
export const login = createAsyncThunk(
	"auth/login",
	async (credentials, thunkAPI) => {
		try {
			const response = await apiClient.post("/auth/admin-logIn", credentials);
			// console.log(response);
			return response.data;
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
		} catch (error: any) {
			console.log(error);
			return thunkAPI.rejectWithValue(error);
		}
	}
);
export const createRole = createAsyncThunk(
	"auth/createRole",
	async (formData: Role, thunkAPI) => {
		try {
			const response = await apiClient.post("admin/role-based-user", formData);
			// console.log(response);
			return response.data;
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
		} catch (error: any) {
			console.log(error);
			return thunkAPI.rejectWithValue(error);
		}
	}
);

type AuthState = {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	user: any[];
	isLoading: boolean;
	error: unknown | null;
};

const initialState: AuthState = {
	user: [],
	isLoading: false,
	error: null
};

const authSlice = createSlice({
	name: "auth",
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			//login
			.addCase(login.pending, (state) => {
				state.isLoading = true;
				state.error = null;
			})
			.addCase(login.fulfilled, (state, action) => {
				state.isLoading = false;
				state.error = null;
				state.user = action.payload;
			})
			.addCase(login.rejected, (state, action) => {
				state.isLoading = false;
				state.error = action.payload;
			});
	}
});

export default authSlice.reducer;
