import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "@/lib/apiClient";
import { getQueryParams } from "@/lib/utils";
// Login User
export const getUsers = createAsyncThunk("users/getUsers", async (filter, thunkAPI) => {
	console.log(`/admin?${getQueryParams(filter)}`);
	try {
		const response = await apiClient.get(`/admin?${getQueryParams(filter)}`);
		// console.log(response);
		return response.data;
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
export const getAllRoles = createAsyncThunk("users/getAllRoles", async (filter, thunkAPI) => {
	try {
		const response = await apiClient.get('/admin/role');
		// console.log(response);
		return response.data;
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
export const getUserByRole = createAsyncThunk("users/getUserByRole", async (roles, thunkAPI) => {
	try {
		const response = await apiClient.get(`/admin?role=${roles}`);
		// console.log(response);
		return response.data;
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});
export const getEmployeeList = createAsyncThunk("users/getEmployeeList", async (roles, thunkAPI) => {
	try {
		const response = await apiClient.get(`/admin?role=employee`);
		// console.log(response);
		return response.data;
	} catch (error) {
		console.log(error);
		return thunkAPI.rejectWithValue(error);
	}
});


export const updateEmployee = createAsyncThunk(
	"users/updateEmployee",
	async ({ id, data }, thunkAPI) => {
		try {
			const response = await apiClient.put(`/admin/${id}`, data);
			return response.data;
		} catch (error) {
			console.log(error);
			return thunkAPI.rejectWithValue(error);
		}
	}
);

export const deleteEmployee = createAsyncThunk(
	"users/deleteEmployee",
	async (id, thunkAPI) => {
		try {
			const response = await apiClient.delete(`/admin/${id}`);
			return { id, data: response.data };
		} catch (error) {
			console.log(error);
			return thunkAPI.rejectWithValue(error);
		}
	}
);




export const getUserById = createAsyncThunk(
	"users/getUserById",
	async (id, thunkAPI) => {
		try {
			const response = await apiClient.get(`/admin/${id}`);
			return response.data;
		} catch (error) {
			console.log(error);
			return thunkAPI.rejectWithValue(error);
		}
	}
);


const initialState = {
	users: { data: [], isLoading: false, error: null },
	allRoles: { data: [], isLoading: false, error: null },
	userByRole: { data: [], isLoading: false, error: null },
	employeeList: { data: [], isLoading: false, error: null },

	selectedUser: { data: null, isLoading: false, error: null },

	userFilter: { email: '', sortBy: '', total: '', page: '', limit: '', role: 'all', }
};

const UserSlice = createSlice({
	name: "users",
	initialState,
	reducers: {
		setUserFilter: (state, action) => {
			const { email, sortBy, role, page, limit, total } = action.payload
			state.userFilter.email = email ?? ''
			state.userFilter.sortBy = sortBy ?? '';
			state.userFilter.role = role ?? '';
			state.userFilter.total = total ?? '';
			state.userFilter.page = page ?? '';
			state.userFilter.limit = limit ?? '';
		}
	},
	extraReducers: (builder) => {
		builder
			.addCase(getUsers.pending, (state) => {
				state.users.isLoading = true;
				state.users.error = null;
			})
			.addCase(getUsers.fulfilled, (state, action) => {
				state.users.isLoading = false;
				state.users.error = null;
				state.users.data = action.payload;
			})
			.addCase(getUsers.rejected, (state, action) => {
				state.users.isLoading = false;
				state.users.error = action.payload;
			})
			// allRoles
			.addCase(getAllRoles.pending, (state) => {
				state.allRoles.isLoading = true;
				state.allRoles.error = null;
			})
			.addCase(getAllRoles.fulfilled, (state, action) => {
				state.allRoles.isLoading = false;
				state.allRoles.error = null;
				state.allRoles.data = action.payload;
			})
			.addCase(getAllRoles.rejected, (state, action) => {
				state.allRoles.isLoading = false;
				state.allRoles.error = action.payload;
			})
			// getUserByRole
			.addCase(getUserByRole.pending, (state) => {
				state.userByRole.isLoading = true;
				state.userByRole.error = null;
			})
			.addCase(getUserByRole.fulfilled, (state, action) => {
				state.userByRole.isLoading = false;
				state.userByRole.error = null;
				state.userByRole.data = action.payload;
			})
			.addCase(getUserByRole.rejected, (state, action) => {
				state.userByRole.isLoading = false;
				state.userByRole.error = action.payload;
			})
			// getEmployeeList
			.addCase(getEmployeeList.pending, (state) => {
				state.employeeList.isLoading = true;
				state.employeeList.error = null;
			})
			.addCase(getEmployeeList.fulfilled, (state, action) => {
				state.employeeList.isLoading = false;
				state.employeeList.error = null;
				state.employeeList.data = action.payload;
			})
			.addCase(getEmployeeList.rejected, (state, action) => {
				state.employeeList.isLoading = false;
				state.employeeList.error = action.payload;
			})


			// updateEmployee
			.addCase(updateEmployee.pending, (state) => {
				state.users.isLoading = true;
				state.users.error = null;
			})
			.addCase(updateEmployee.fulfilled, (state, action) => {
				state.users.isLoading = false;
				state.users.error = null;

				// 🔥 users list me bhi update reflect karo (important)
				if (state.users.data?.results) {
					const index = state.users.data.results.findIndex(
						(u) => u._id === action.payload._id
					);

					if (index !== -1) {
						state.users.data.results[index] = action.payload;
					}
				}
			})
			.addCase(updateEmployee.rejected, (state, action) => {
				state.users.isLoading = false;
				state.users.error = action.payload;
			})


			// getUserById
            .addCase(getUserById.pending, (state) => {
				state.selectedUser.isLoading = true;
				state.selectedUser.error = null;
			})
		.addCase(getUserById.fulfilled, (state, action) => {
			state.selectedUser.isLoading = false;
			state.selectedUser.data = action.payload;
		})
		.addCase(getUserById.rejected, (state, action) => {
			state.selectedUser.isLoading = false;
			state.selectedUser.error = action.payload;
		})



		// deleteEmployee
.addCase(deleteEmployee.pending, (state) => {
	state.users.isLoading = true;
	state.users.error = null;
})
.addCase(deleteEmployee.fulfilled, (state, action) => {
	state.users.isLoading = false;
	state.users.error = null;

	// 🔥 users list se remove karo
	if (state.users.data?.results) {
		state.users.data.results = state.users.data.results.filter(
			(u) => u._id !== action.payload.id
		);
	}
})
.addCase(deleteEmployee.rejected, (state, action) => {
	state.users.isLoading = false;
	state.users.error = action.payload;
})



}
});

export const { setUserFilter } = UserSlice.actions;
export default UserSlice.reducer;
