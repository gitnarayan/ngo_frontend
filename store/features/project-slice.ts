/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "@/lib/apiClient";
import { getQueryParams } from "@/lib/utils";
import { Donar, FilterType } from "@/types/project";
// Async Thunks
export const createProject = createAsyncThunk(
	"project/createProject",
	async (data: any, thunkAPI) => {
		try {
			const response = await apiClient.post("/project", data);
			return response.data;
		} catch (error: any) {
			console.log(error);
			return thunkAPI.rejectWithValue(error?.response?.data);
		}
	}
);

export const addLocation = createAsyncThunk(
	"project/addLocation",
	async (data: any, thunkAPI) => {
		// console.log(data);
		// console.log(`/project/location/${data?.id}`, data?.formData);
		try {
			const response = await apiClient.patch(
				`/project/location/${data.id}`,
				data.formData
			);
			return response.data;
		} catch (error: any) {
			console.log(error);
			return thunkAPI.rejectWithValue(error.response.data);
		}
	}
);

export const addProblemStatement = createAsyncThunk(
	"project/addProblemStatement",
	async (data: any, thunkAPI) => {
		try {
			const response = await apiClient.patch(
				`/project/problem-statement/${data.id}`,
				data.formData
			);
			return response.data;
		} catch (error: any) {
			console.log(error);
			return thunkAPI.rejectWithValue(error.response.data);
		}
	}
);

export const addIndicators = createAsyncThunk(
	"project/addIndicators",
	async (data: any, thunkAPI) => {
		try {
			const response = await apiClient.patch(
				`/project/indicators/${data.id}`,
				data.formData
			);
			return response.data;
		} catch (error: any) {
			console.log(error);
			return thunkAPI.rejectWithValue(error.response.data);
		}
	}
);

export const addBudget = createAsyncThunk(
	"project/AddBudget",
	async (data: any, thunkAPI) => {
		try {
			const response = await apiClient.patch(
				`/project/budget/${data.id}`,
				data.formData
			);
			return response.data;
		} catch (error: any) {
			console.log(error);
			return thunkAPI.rejectWithValue(error.response.data);
		}
	}
);

export const uploadPdf = createAsyncThunk(
	"project/UploadPdf",
	async (data: any, thunkAPI) => {
		try {
			const response = await apiClient.patch(
				`/project/upload-pdf/${data.id}`,
				data.formData
			);
			return response.data;
		} catch (error: any) {
			console.log(error);
			return thunkAPI.rejectWithValue(error.response.data);
		}
	}
);
export const getAllProject = createAsyncThunk(
	"project/getAllProject",
	async (filter: FilterType, thunkAPI) => {
		try {
			const queryString = getQueryParams(filter as any);
			console.log(`/project?${queryString}`);
			const response = await apiClient.get(`/project?${queryString}`);
			return response.data;
		} catch (error: any) {
			console.log(error);
			return thunkAPI.rejectWithValue(error);
		}
	}
);
export const addDonar = createAsyncThunk(
	"project/addDonar",
	async (data: Donar, thunkAPI) => {
		try {
			const response = await apiClient.post(`/donor`, data);
			return response.data;
		} catch (error: any) {
			console.log(error);
			return thunkAPI.rejectWithValue(error);
		}
	}
);
export const getProjectDetails = createAsyncThunk(
	"project/getProjectDetails",
	async (id: string, thunkAPI) => {
		try {
			const response = await apiClient.get(`/project/${id}`);
			return response.data;
		} catch (error: any) {
			console.log(error);
			return thunkAPI.rejectWithValue(error);
		}
	}
);
export const getAssignedUser = createAsyncThunk(
	"project/getAssignedUser",
	async (role: string, thunkAPI) => {
		try {
			console.log(`/admin/unassigned?${getQueryParams(role)}`);
			const response = await apiClient.get(`/admin/unassigned?${getQueryParams(role)}`);

			return response.data;
		} catch (error: any) {
			console.log(error);
			return thunkAPI.rejectWithValue(error);
		}
	}
);
export const assignProject = createAsyncThunk(
	"project/assignProject",
	async (data: any, thunkAPI) => {
		try {
			console.log(`/project/${data?.url}`, data)
			const response = await apiClient.patch(`/project/${data?.url}`, data?.id);
			return response.data;
		} catch (error: any) {
			console.log(error);
			return thunkAPI.rejectWithValue(error);
		}
	}
);
export const getAssignProject = createAsyncThunk(
	"project/getAssignProject",
	async (id: string, thunkAPI) => {
		try {
			console.log(`/project/assign-to-employee-operator/${id}`);
			const response = await apiClient.get(`/project/assign-to-employee-operator/${id}`);
			console.log(response);
			return response.data;
		} catch (error: any) {
			console.log(error);
			return thunkAPI.rejectWithValue(error);
		}
	}
);

export const getAssignedProject = createAsyncThunk(
	"project/getAssignedProject",
	async (data: any, thunkAPI) => {
		try {
			const response = await apiClient.get(
				`/project/projectByManagerOrCoordinator`
			);
			return response.data;
		} catch (error: any) {
			console.log(error);
			return thunkAPI.rejectWithValue(error);
		}
	}
);

const projectSlice = createSlice({
	name: "project",
	initialState: {
		currentProject: { data: [], isLoading: false, error: null },
		allProject: { data: [], isLoading: false, error: null },
		projectDetails: { data: [], isLoading: false, error: null },
		projectAssign: { data: [], isLoading: false, error: null },
		assignedProject: { data: [], isLoading: false, error: null },
		assignEmpOprProject: { data: [], isLoading: false, error: null },
		assignedUser: { data: [], isLoading: false, error: null },
		projectTab: 'all'
	},
	reducers: {
		clearProjectData: (state) => {
			state.currentProject.data = [];
		},
		setProjectTab: (state, action) => {
			state.projectTab = action.payload
		}
	},
	extraReducers: (builder) => {
		const actions = [
			createProject,
			addLocation,
			addProblemStatement,
			addIndicators,
			addBudget,
			uploadPdf
		];

		actions.forEach((action) => {
			builder
				.addCase(action.pending, (state) => {
					state.currentProject.isLoading = true;
					state.currentProject.error = null;
				})
				.addCase(action.fulfilled, (state, action) => {
					state.currentProject.isLoading = false;
					state.currentProject.data = action.payload;
					state.currentProject.error = null;
				})
				.addCase(action.rejected, (state, action) => {
					state.currentProject.isLoading = false;
					state.currentProject.error = action.payload as any;
				});
		});
		builder
			.addCase(getAllProject.pending, (state) => {
				state.allProject.isLoading = true;
				state.allProject.error = null;
			})
			.addCase(getAllProject.fulfilled, (state, action) => {
				state.allProject.isLoading = false;
				state.allProject.data = action.payload;
				state.allProject.error = null;
			})
			.addCase(getAllProject.rejected, (state, action) => {
				state.allProject.isLoading = false;
				state.allProject.error = action.payload as any;
			})
			.addCase(getProjectDetails.pending, (state) => {
				state.projectDetails.isLoading = true;
				state.projectDetails.error = null;
			})
			.addCase(getProjectDetails.fulfilled, (state, action) => {
				state.projectDetails.isLoading = false;
				state.projectDetails.data = action.payload;
				state.projectDetails.error = null;
			})
			.addCase(getProjectDetails.rejected, (state, action) => {
				state.projectDetails.isLoading = false;
				state.projectDetails.error = action.payload as any;
			})
			// projectAssign
			.addCase(assignProject.pending, (state) => {
				state.projectAssign.isLoading = true;
				state.projectAssign.error = null;
			})
			.addCase(assignProject.fulfilled, (state, action) => {
				state.projectAssign.isLoading = false;
				state.projectAssign.data = action.payload;
				state.projectAssign.error = null;
			})
			.addCase(assignProject.rejected, (state, action) => {
				state.projectAssign.isLoading = false;
				state.projectAssign.error = action.payload as any;
			})
			// getAssignedProject
			.addCase(getAssignedProject.pending, (state) => {
				state.assignedProject.isLoading = true;
				state.assignedProject.error = null;
			})
			.addCase(getAssignedProject.fulfilled, (state, action) => {
				state.assignedProject.isLoading = false;
				state.assignedProject.data = action.payload;
				state.assignedProject.error = null;
			})
			.addCase(getAssignedProject.rejected, (state, action) => {
				state.assignedProject.isLoading = false;
				state.assignedProject.error = action.payload as any;
			})
			// getAssignedProject
			.addCase(getAssignProject.pending, (state) => {
				state.assignEmpOprProject.isLoading = true;
				state.assignEmpOprProject.error = null;
			})
			.addCase(getAssignProject.fulfilled, (state, action) => {
				state.assignEmpOprProject.isLoading = false;
				state.assignEmpOprProject.data = action.payload;
				state.assignEmpOprProject.error = null;
			})
			.addCase(getAssignProject.rejected, (state, action) => {
				state.assignEmpOprProject.isLoading = false;
				state.assignEmpOprProject.error = action.payload as any;
			})
			// assignedUser
			.addCase(getAssignedUser.pending, (state) => {
				state.assignedUser.isLoading = true;
				state.assignedUser.error = null;
			})
			.addCase(getAssignedUser.fulfilled, (state, action) => {
				state.assignedUser.isLoading = false;
				state.assignedUser.data = action.payload;
				state.assignedUser.error = null;
			})
			.addCase(getAssignedUser.rejected, (state, action) => {
				state.assignedUser.isLoading = false;
				state.assignedUser.error = action.payload as any;
			});
	}
});

export const { clearProjectData, setProjectTab } = projectSlice.actions;
export default projectSlice.reducer;
