import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "@/lib/apiClient";
import { getQueryParams } from "@/lib/utils";
import { getDalyTask } from "./employee-slice";

export const submitActivity = createAsyncThunk("employeeTask/submitActivity", async ({ taskId, formData }, thunkAPI) => {
	try {
		const response = await apiClient.patch(`/task/activity-status/${taskId}`, formData, {
			headers: { 'Content-Type': 'multipart/form-data' }
		});
		// console.log(response);
		if (response.status === 200) {
			thunkAPI.dispatch(getDalyTask());
		}
		return { status: response?.status, data: response.data };
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
export const conductTask = createAsyncThunk("employeeTask/conductTask", async ({ taskId, apiEndPoint, formData }, thunkAPI) => {
	try {
		const response = await apiClient.patch(`/task/activity-status/${taskId}/${apiEndPoint}`, formData, {
			headers: { 'Content-Type': 'multipart/form-data' }
		});
		// console.log(response);
		if (response.status === 200) {
			thunkAPI.dispatch(getDalyTask());
		}
		return { status: response?.status, data: response.data };
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});

export const projectFormSubmit = createAsyncThunk("employeeTask/projectFormSubmit", async ({ taskId, updatedFormData }, thunkAPI) => {
	try {
		const response = await apiClient.post(`/beneficiary/${taskId}`, updatedFormData);
		console.log(response);
		if (response.status === 200) {
			thunkAPI.dispatch(getDalyTask());
		}
		return { status: response?.status, data: response.data };
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
export const getBeneficiaryDta = createAsyncThunk("employeeTask/getBeneficiaryDta", async (contact, thunkAPI) => {
	try {
		const response = await apiClient.get(`/beneficiary/contact?contact=${contact}`);
		return { status: response?.status, data: response.data };
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
export const getDocumentList = createAsyncThunk("employeeTask/getDocumentList", async (_, thunkAPI) => {
	try {
		const response = await apiClient.get(`/products`);
		// console.log(response);

		return response.data;
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
export const getSubmittedBeneficiary = createAsyncThunk("employeeTask/getSubmittedBeneficiary", async (id, thunkAPI) => {
	try {
		const response = await apiClient.get(`/beneficiary/submittedBeneficiary?taskId=${id}`);
		return response.data;
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});

const initialState = {
	activity: { data: [], isLoading: false, error: null },
	beneficiaryData: { data: [], isLoading: false, error: null },
	documentList: { data: [], isLoading: false, error: null },
	submittedBeneficiary: { data: [], isLoading: false, error: null },
};

const employeeTaskSlice = createSlice({
	name: "employeeTask",
	initialState,
	reducers: {
		resetBeneficiaryData: (state) => {
			state.beneficiaryData.data = [];
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(submitActivity.pending, (state) => {
				state.activity.isLoading = true;
				state.activity.error = null;
			})
			.addCase(submitActivity.fulfilled, (state, action) => {
				state.activity.isLoading = false;
				state.activity.error = null;
				state.activity.data = action.payload;
			})
			.addCase(submitActivity.rejected, (state, action) => {
				state.activity.isLoading = false;
				state.activity.error = action.payload;
			})
			// getBeneficiaryDta
			.addCase(getBeneficiaryDta.pending, (state) => {
				state.beneficiaryData.isLoading = true;
				state.beneficiaryData.error = null;
			})
			.addCase(getBeneficiaryDta.fulfilled, (state, action) => {
				state.beneficiaryData.isLoading = false;
				state.beneficiaryData.error = null;
				state.beneficiaryData.data = action.payload;
			})
			.addCase(getBeneficiaryDta.rejected, (state, action) => {
				state.beneficiaryData.isLoading = false;
				state.beneficiaryData.error = action.payload;
			})
			// getDocumentList
			.addCase(getDocumentList.pending, (state) => {
				state.documentList.isLoading = true;
				state.documentList.error = null;
			})
			.addCase(getDocumentList.fulfilled, (state, action) => {
				state.documentList.isLoading = false;
				state.documentList.error = null;
				state.documentList.data = action.payload;
			})
			.addCase(getDocumentList.rejected, (state, action) => {
				state.documentList.isLoading = false;
				state.documentList.error = action.payload;
			})
			// getDocumentList
			.addCase(getSubmittedBeneficiary.pending, (state) => {
				state.submittedBeneficiary.isLoading = true;
				state.submittedBeneficiary.error = null;
			})
			.addCase(getSubmittedBeneficiary.fulfilled, (state, action) => {
				state.submittedBeneficiary.isLoading = false;
				state.submittedBeneficiary.error = null;
				state.submittedBeneficiary.data = action.payload;
			})
			.addCase(getSubmittedBeneficiary.rejected, (state, action) => {
				state.submittedBeneficiary.isLoading = false;
				state.submittedBeneficiary.error = action.payload;
			})
	}
});
export const { resetBeneficiaryData } = employeeTaskSlice.actions;
export default employeeTaskSlice.reducer;
