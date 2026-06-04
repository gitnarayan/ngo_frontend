import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "@/lib/apiClient";

export interface DashboardStats {
  projects: {
    total: number;
    pending: number;
    active: number;
    completed: number;
    rejected: number;
  };
  team: {
    total: number;
    byRole: {
      coordinator: number;
      projectManager: number;
      admin: number;
      hr: number;
      employee_role: number;
      [key: string]: number;
    };
  };
  dues: {
    pending: {
      count: number;
      amount: number;
    };
    paid: {
      count: number;
      amount: number;
    };
  };
  kpiCompletion: number;
  taskPerformance: {
    total: number;
    complete: number;
    inProgress: number;
    pending: number;
    cancelled: number;
  };
  generatedAt: string;
}

interface DashboardStatsState {
  dashboardStats: {
    data: DashboardStats | null;
    isLoading: boolean;
    error: null;
  };
}

const initialState: DashboardStatsState = {
  dashboardStats: {
    data: null,
    isLoading: false,
    error: null,
  },
};

export const getAdminDashboardStats = createAsyncThunk(
  "adminDashboard/getDashboardStats",
  async (_, thunkAPI) => {
    try {
      const response = await apiClient.get<DashboardStats>(`/admin/dashboard-stats`);
      return response.data;
    } catch (error) {
      console.log(error);
      return thunkAPI.rejectWithValue(error);
    }
  }
);

const adminDashboardSlice = createSlice({
  name: "adminDashboard",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAdminDashboardStats.pending, (state) => {
        state.dashboardStats.isLoading = true;
        state.dashboardStats.error = null;
      })
      .addCase(getAdminDashboardStats.fulfilled, (state, action) => {
        state.dashboardStats.isLoading = false;
        state.dashboardStats.error = null;
        state.dashboardStats.data = action.payload;
      })
      .addCase(getAdminDashboardStats.rejected, (state, action) => {
        state.dashboardStats.isLoading = false;
        state.dashboardStats.error = action.payload as any;
      });
  },
});

export default adminDashboardSlice.reducer;
