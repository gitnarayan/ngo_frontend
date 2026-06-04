import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import apiClient from "@/lib/apiClient";
import { AppDispatch, RootState } from "@/store/store"; 
import { getDalyTask } from "../employee/employee-slice";
import { getAssignTask } from "../features/Common-slice";


interface ApiResponse<T = any> {
	data: T;
	status: number;
}

interface AssignedTaskState {
	data: any[];
	isLoading: boolean;
	error: any | null;
}

interface CoordinatorState {
	assignedTask: AssignedTaskState;
}

interface AssignTaskPayload {
	[key: string]: any; 
}

interface ApproveReschedulePayload {
	id: string;
	formData: any;
}

interface CancelResidualPayload {
	id: string;
	data: any;
}


export const assignTask = createAsyncThunk<
	ApiResponse,
	AssignTaskPayload,
	{ rejectValue: any }
>("coordinator/assignTask", async (payload, thunkAPI) => {
	try {
		const response = await apiClient.post(`/task`, payload);
		return { data: response.data, status: response.status };
	} catch (error) {
		return thunkAPI.rejectWithValue(error);
	}
});

export const approveReschedule = createAsyncThunk<
	ApiResponse,
	ApproveReschedulePayload,
	{ dispatch: AppDispatch; rejectValue: any }
>("coordinator/approveReschedule", async ({ id, formData }, thunkAPI) => {
	try {
		const response = await apiClient.patch(`/task/reschedule/${id}`, formData);

		if (response.status === 200) {
			thunkAPI.dispatch(getAssignTask());
			thunkAPI.dispatch(getDalyTask());
		}

		return { data: response.data, status: response.status };
	} catch (error) {
		return thunkAPI.rejectWithValue(error);
	}
});

export const rejectReschedule = createAsyncThunk<
	ApiResponse,
	string,
	{ dispatch: AppDispatch; rejectValue: any }
>("coordinator/rejectReschedule", async (id, thunkAPI) => {
	try {
		const response = await apiClient.patch(`/task/reschedule/reject/${id}`);

		if (response.status === 200) {
			thunkAPI.dispatch(getDalyTask());
		}

		return { data: response.data, status: response.status };
	} catch (error) {
		return thunkAPI.rejectWithValue(error);
	}
});

export const cancelResidualTask = createAsyncThunk<
	ApiResponse,
	CancelResidualPayload,
	{ dispatch: AppDispatch; rejectValue: any }
>("employeeTask/cancelResidualTask", async ({ id, data }, thunkAPI) => {
	try {
		const response = await apiClient.patch(
			`/task/activity-status/cancel-approval/${id}`,
			data
		);

		if (response.status === 200) {
			thunkAPI.dispatch(getAssignTask(""));
			thunkAPI.dispatch(getDalyTask());
		}

		return { data: response.data, status: response.status };
	} catch (error) {
		return thunkAPI.rejectWithValue(error);
	}
});

const initialState: CoordinatorState = {
	assignedTask: {
		data: [],
		isLoading: false,
		error: null,
	},
};

const CoordinatorSlice = createSlice({
	name: "coordinator",
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			// assignTask
			.addCase(assignTask.pending, (state) => {
				state.assignedTask.isLoading = true;
				state.assignedTask.error = null;
			})
			.addCase(assignTask.fulfilled, (state, action: PayloadAction<ApiResponse>) => {
				state.assignedTask.isLoading = false;
				state.assignedTask.error = null;
				state.assignedTask.data = action.payload.data;
			})
			.addCase(assignTask.rejected, (state, action: PayloadAction<any | undefined>) => {
				state.assignedTask.isLoading = false;
				state.assignedTask.error = action.payload;
			});
	},
});

export default CoordinatorSlice.reducer;
