import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "@/lib/apiClient";

export const addInstallment = createAsyncThunk("milestone/addInstallment", async (data, thunkAPI) => {
	try {
		const response = await apiClient.put(`/project/installment/${data.id}`, data.installments);
		// console.log(response);
		await thunkAPI.dispatch(getInstallment(data.id));
		return response.data;
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
export const getInstallment = createAsyncThunk("milestone/getInstallment", async (id, thunkAPI) => {
	try {
		const response = await apiClient.get(`/project/installment/${id}`);

		// console.log(response);
		return response.data;
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
export const getProjectBudget = createAsyncThunk("milestone/getProjectBudget", async (id, thunkAPI) => {
	try {
		const response = await apiClient.get(`/project/budget/${id}`);
		// console.log(response.data);
		return response.data;
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
export const UpdateInstallment = createAsyncThunk("milestone/UpdateInstallment", async (ids, thunkAPI) => {
	console.log(ids);
	try {
		const response = await apiClient.patch(`/project/installment/${ids.id}/${ids.updateId}`, ids?.data);
		await thunkAPI.dispatch(getInstallment(ids.id));
		// console.log(response);
		return response.data;
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
export const addMilestone = createAsyncThunk("milestone/addMilestone", async (submitData, thunkAPI) => {
	try {
		const response = await apiClient.post(`/milestone`, submitData);
		// console.log(response);
		return response.data;
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
export const updateMilestone = createAsyncThunk("milestone/updateMilestone", async (submitData, thunkAPI) => {
	try {
		const response = await apiClient.patch(`/milestone/${submitData?.id}`, submitData?.data);
		// console.log(response);
		return response.data;
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
export const deleteMilestone = createAsyncThunk("milestone/deleteMilestone", async (id, thunkAPI) => {
	try {
		const response = await apiClient.delete(`/milestone/${id}`);
		// console.log(response);
		return response.data;
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
export const addNewActivity = createAsyncThunk("milestone/addNewActivity", async (data, thunkAPI) => {
	try {
		const response = await apiClient.post(`/project-activity`, data);
		await thunkAPI.dispatch(getActivity());
		// console.log(response);
		return response.data;
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
export const getActivity = createAsyncThunk("milestone/getActivity", async (_, thunkAPI) => {
	try {
		const response = await apiClient.get(`/project-activity`);
		// console.log(response);
		return response.data;
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});


const milestoneSlice = createSlice({
	name: "milestone",
	initialState: {
		addInstallment: { data: [], isLoading: false, error: null },
		installment: { data: [], isLoading: false, error: null },
		projectBudget: { data: [], isLoading: false, error: null },
		allActivity: { data: [], isLoading: false, error: null },
	},
	reducers: {
		clearInstallmentData: (state) => {
			state.installment.data = [];
		}
	},
	extraReducers: (builder) => {
		builder
			//addInstallment
			.addCase(addInstallment.pending, (state) => {
				state.addInstallment.isLoading = true;
				state.addInstallment.error = null;
			})
			.addCase(addInstallment.fulfilled, (state, action) => {
				state.addInstallment.isLoading = false;
				state.addInstallment.error = null;
				state.addInstallment.data = action.payload;
			})
			.addCase(addInstallment.rejected, (state, action) => {
				state.addInstallment.isLoading = false;
				state.addInstallment.error = action.payload;
			})
			// 
			.addCase(getInstallment.pending, (state) => {
				state.installment.isLoading = true;
				state.installment.error = null;
			})
			.addCase(getInstallment.fulfilled, (state, action) => {
				state.installment.isLoading = false;
				state.installment.error = null;
				state.installment.data = action.payload;
			})
			.addCase(getInstallment.rejected, (state, action) => {
				state.installment.isLoading = false;
				state.installment.error = action.payload;
			})
			// getProjectBudget
			.addCase(getProjectBudget.pending, (state) => {
				state.projectBudget.isLoading = true;
				state.projectBudget.error = null;
			})
			.addCase(getProjectBudget.fulfilled, (state, action) => {
				state.projectBudget.isLoading = false;
				state.projectBudget.error = null;
				state.projectBudget.data = action.payload;
			})
			.addCase(getProjectBudget.rejected, (state, action) => {
				state.projectBudget.isLoading = false;
				state.projectBudget.error = action.payload;
			})
			// getActivity
			.addCase(getActivity.pending, (state) => {
				state.allActivity.isLoading = true;
				state.allActivity.error = null;
			})
			.addCase(getActivity.fulfilled, (state, action) => {
				state.allActivity.isLoading = false;
				state.allActivity.error = null;
				state.allActivity.data = action.payload;
			})
			.addCase(getActivity.rejected, (state, action) => {
				state.allActivity.isLoading = false;
				state.allActivity.error = action.payload;
			});
	},
});

export const { clearInstallmentData } = milestoneSlice.actions;
export default milestoneSlice.reducer;
