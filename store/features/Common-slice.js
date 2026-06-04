import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "@/lib/apiClient";
import { getQueryParams } from "@/lib/utils";

export const getAssignTask = createAsyncThunk("common/getAssignTask", async (filter, thunkAPI) => {
	try {
		// console.log(`--/task/task-assignBy?${getQueryParams(filter || '')}`);
		const response = await apiClient.get(`/task/task-assignBy?${getQueryParams(filter || '')}`);
		return response.data;
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});

export const getSpocPerson = createAsyncThunk("common/getSpocPerson", async (filter, thunkAPI) => {
	try {
		const response = await apiClient.get(`/spoc-user?${getQueryParams(filter)}`);
		// console.log(response);
		return response.data;
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
export const addSpocPerson = createAsyncThunk("common/addSpocPerson", async (data, thunkAPI) => {
	try {
		const response = await apiClient.post(`/spoc-user`, data);
		// console.log(response);
		return response.data;
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
export const getNotification = createAsyncThunk("common/getNotification", async (data, thunkAPI) => {
	try {
		const response = await apiClient.get(`/notification`, data);

		return response.data;
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
export const downloadSurvey = createAsyncThunk("common/downloadSurvey", async (params, thunkAPI) => {
	try {
		const response = await apiClient.get(`/survey/export-excel?${getQueryParams(params)}`, {
			responseType: "blob",
		});
		return { status: response.status, data: response.data };
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
export const getSurveyList = createAsyncThunk("common/getSurveyList", async (_, thunkAPI) => {
	try {
		const response = await apiClient.get(`/survey/createdBy`);
		console.log(response);
		return response.data;
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
export const createSurveyList = createAsyncThunk("common/createSurveyList", async (createSurvey, thunkAPI) => {
	try {
		const response = await apiClient.post(`/survey`, createSurvey);

		return response.data;
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
export const updateSurveyList = createAsyncThunk("common/updateSurveyList", async ({ surveyId, updateSurvey }, thunkAPI) => {
	try {
		const response = await apiClient.patch(`/survey/${surveyId}`, updateSurvey);
		// console.log(response);
		if (response.status === 200) {
			thunkAPI.dispatch(getSurveyList());
		}
		return { status: response.status, data: response.data };
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
export const assignSurvey = createAsyncThunk("common/updateSurveyList", async ({ id, userID }, thunkAPI) => {
	try {
		console.log(`/survey/assignSurvey/${id}`, userID);

		const response = await apiClient.patch(`/survey/assignSurvey/${id}`, userID);
		console.log(response);
		return { status: response.status, data: response.data };
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
export const getProfile = createAsyncThunk("common/getProfile", async (_, thunkAPI) => {
	try {
		const response = await apiClient.get(`/admin/profile`);
		console.log(response);
		return { status: response.status, data: response.data };
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});

export const getDistrict = createAsyncThunk("common/getDistrict", async (selectedStateCode , thunkAPI) => {
	try {
		const response = await apiClient.get(`/town/district/${selectedStateCode}`);
		console.log(response);
		return response.data;
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});

export const getStates = createAsyncThunk("common/getStates", async (_, thunkAPI) => {
	try {
		const response = await apiClient.get(`/town/states`);
		console.log(response);
		return response.data;
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});

const initialState = {
	assignTask: { data: [], isLoading: false, error: null },
	spocPerson: { data: [], isLoading: false, error: null },
	notification: { data: [], isLoading: false, error: null },
	surveyList: { data: [], isLoading: false, error: null },
	profileDetails: { data: [], isLoading: false, error: null },
	district: { data: [], isLoading: false, error: null },
	states: { data: [], isLoading: false, error: null },
};

const CommonSlice = createSlice({
	name: "common",
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(getAssignTask.pending, (state) => {
				state.assignTask.isLoading = true;
				state.assignTask.error = null;
			})
			.addCase(getAssignTask.fulfilled, (state, action) => {
				state.assignTask.isLoading = false;
				state.assignTask.error = null;
				state.assignTask.data = action.payload;
			})
			.addCase(getAssignTask.rejected, (state, action) => {
				state.assignTask.isLoading = false;
				state.assignTask.error = action.payload;
			})
			.addCase(getSpocPerson.pending, (state) => {
				state.spocPerson.isLoading = true;
				state.spocPerson.error = null;
			})
			.addCase(getSpocPerson.fulfilled, (state, action) => {
				state.spocPerson.isLoading = false;
				state.spocPerson.error = null;
				state.spocPerson.data = action.payload;
			})
			.addCase(getSpocPerson.rejected, (state, action) => {
				state.spocPerson.isLoading = false;
				state.spocPerson.error = action.payload;
			})
			// notification
			.addCase(getNotification.pending, (state) => {
				state.notification.isLoading = true;
				state.notification.error = null;
			})
			.addCase(getNotification.fulfilled, (state, action) => {
				state.notification.isLoading = false;
				state.notification.error = null;
				state.notification.data = action.payload;
			})
			.addCase(getNotification.rejected, (state, action) => {
				state.notification.isLoading = false;
				state.notification.error = action.payload;
			})
			// getSurveyList
			.addCase(getSurveyList.pending, (state) => {
				state.surveyList.isLoading = true;
				state.surveyList.error = null;
			})
			.addCase(getSurveyList.fulfilled, (state, action) => {
				state.surveyList.isLoading = false;
				state.surveyList.error = null;
				state.surveyList.data = action.payload;
			})
			.addCase(getSurveyList.rejected, (state, action) => {
				state.surveyList.isLoading = false;
				state.surveyList.error = action.payload;
			})
			// getProfile
			.addCase(getProfile.pending, (state) => {
				state.profileDetails.isLoading = true;
				state.profileDetails.error = null;
			})
			.addCase(getProfile.fulfilled, (state, action) => {
				state.profileDetails.isLoading = false;
				state.profileDetails.error = null;
				state.profileDetails.data = action.payload;
			})
			.addCase(getProfile.rejected, (state, action) => {
				state.profileDetails.isLoading = false;
				state.profileDetails.error = action.payload;
			})
			// getDistrict
			.addCase(getDistrict.pending, (state) => {
				state.district.isLoading = true;
				state.district.error = null;
			})
			.addCase(getDistrict.fulfilled, (state, action) => {
				state.district.isLoading = false;
				state.district.error = null;
				state.district.data = action.payload;
			})
			.addCase(getDistrict.rejected, (state, action) => {
				state.district.isLoading = false;
				state.district.error = action.payload;
			})
			// getStates
			.addCase(getStates.pending, (state) => {
				state.states.isLoading = true;
				state.states.error = null;
			})
			.addCase(getStates.fulfilled, (state, action) => {
				state.states.isLoading = false;
				state.states.error = null;
				state.states.data = action.payload;
			})
			.addCase(getStates.rejected, (state, action) => {
				state.states.isLoading = false;
				state.states.error = action.payload;
			})
	}
});

export default CommonSlice.reducer;
