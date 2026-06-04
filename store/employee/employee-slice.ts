import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "@/lib/apiClient";
import { getQueryParams } from "@/lib/utils";
// Login User
export const getDalyTask = createAsyncThunk("employee/getDalyTask", async (_, thunkAPI) => {
	try {
		const response = await apiClient.get(`/task/employee-task`);
		return response.data;
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});

const initialState = {
	dalyTask: { data: [], isLoading: false, error: null },

};

const EmployeeSlice = createSlice({
	name: "employee",
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(getDalyTask.pending, (state) => {
				state.dalyTask.isLoading = true;
				state.dalyTask.error = null;
			})
			.addCase(getDalyTask.fulfilled, (state, action) => {
				state.dalyTask.isLoading = false;
				state.dalyTask.error = null;
				state.dalyTask.data = action.payload;
			})
			.addCase(getDalyTask.rejected, (state, action: any) => {
				state.dalyTask.isLoading = false;
				state.dalyTask.error = action.payload;
			})
	}
});

export default EmployeeSlice.reducer;
