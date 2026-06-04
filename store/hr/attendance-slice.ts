import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "@/lib/apiClient";

interface AttendanceParams {
  page?: number;
  limit?: number;
  date?: string;
  status?: string;
  month?: string;
  year?: string;
  id?: string;
  startDate?: string;
  endDate?: string;
  sortBy?: string;
}

// Async Thunks
export const getAllEmployeesAttendance = createAsyncThunk(
  "attendance/getAllEmployees",
  async (params: AttendanceParams = {}, thunkAPI) => {
    try {
      const urlParams = new URLSearchParams();
      if (params.page) urlParams.append("page", params.page.toString());
      if (params.limit) urlParams.append("limit", params.limit.toString());
      if (params.date) urlParams.append("date", params.date);
      if (params.status) urlParams.append("status", params.status);

      const response = await apiClient.get(`/attendance/all-employees?${urlParams.toString()}`);
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const getEmployeeAttendance = createAsyncThunk(
  "attendance/getEmployee",
  async ({ id, startDate, endDate, page, limit }: AttendanceParams = {}, thunkAPI) => {
    try {
      const urlParams = new URLSearchParams();
      if (startDate) urlParams.append("startDate", startDate);
      if (endDate) urlParams.append("endDate", endDate);
      if (page) urlParams.append("page", page.toString());
      if (limit) urlParams.append("limit", limit.toString());

      const response = await apiClient.get(`/attendance/employee/${id}?${urlParams.toString()}`);
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const getDateWiseAttendance = createAsyncThunk(
  "attendance/getDateWise",
  async (params: AttendanceParams = {}, thunkAPI) => {
    try {
      const urlParams = new URLSearchParams();
      if (params.startDate) urlParams.append("startDate", params.startDate);
      if (params.endDate) urlParams.append("endDate", params.endDate);
      if (params.status) urlParams.append("status", params.status);
      if (params.page) urlParams.append("page", params.page.toString());
      if (params.limit) urlParams.append("limit", params.limit.toString());
      if (params.sortBy) urlParams.append("sortBy", params.sortBy);

      const response = await apiClient.get(`/attendance/date-wise?${urlParams.toString()}`);
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const getAttendanceStatistics = createAsyncThunk(
  "attendance/getStatistics",
  async (params: AttendanceParams = {}, thunkAPI) => {
    try {
      const urlParams = new URLSearchParams();
      if (params.month) urlParams.append("month", params.month);
      if (params.year) urlParams.append("year", params.year);
      if (params.date) urlParams.append("date", params.date);

      const response = await apiClient.get(`/attendance/statistics?${urlParams.toString()}`);
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const getDailySummary = createAsyncThunk(
  "attendance/getDailySummary",
  async (params: AttendanceParams = {}, thunkAPI) => {
    try {
      const urlParams = params.date ? `?date=${params.date}` : "";
      const response = await apiClient.get(`/attendance/daily-summary${urlParams}`);
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

interface AttendanceState {
  allEmployees: {
    data: any[];
    pagination: { total: number; page: number; limit: number; totalPages: number } | null;
    isLoading: boolean;
    error: any;
  };
  employeeDetail: {
    data: any;
    isLoading: boolean;
    error: any;
  };
  dateWise: {
    data: any[];
    isLoading: boolean;
    error: any;
  };
  statistics: {
    data: any;
    isLoading: boolean;
    error: any;
  };
  dailySummary: {
    data: any;
    isLoading: boolean;
    error: any;
  };
  filters: {
    date: string;
    month: string;
    year: string;
    status: string;
    search: string;
  };
}

const initialState: AttendanceState = {
  allEmployees: { data: [], pagination: null, isLoading: false, error: null },
  employeeDetail: { data: null, isLoading: false, error: null },
  dateWise: { data: [], isLoading: false, error: null },
  statistics: { data: null, isLoading: false, error: null },
  dailySummary: { data: null, isLoading: false, error: null },
  filters: {
    date: new Date().toISOString().split("T")[0],
    month: new Date().getMonth().toString(),
    year: new Date().getFullYear().toString(),
    status: "all",
    search: "",
  },
};

const attendanceSlice = createSlice({
  name: "attendance",
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
    },
    clearEmployeeDetail: (state) => {
      state.employeeDetail.data = null;
    },
  },
  extraReducers: (builder) => {
    // getAllEmployeesAttendance
    builder
      .addCase(getAllEmployeesAttendance.pending, (state) => {
        state.allEmployees.isLoading = true;
        state.allEmployees.error = null;
      })
      .addCase(getAllEmployeesAttendance.fulfilled, (state, action) => {
        state.allEmployees.isLoading = false;
        state.allEmployees.data = action.payload?.data || [];
        state.allEmployees.pagination = action.payload?.pagination || null;
      })
      .addCase(getAllEmployeesAttendance.rejected, (state, action) => {
        state.allEmployees.isLoading = false;
        state.allEmployees.error = action.payload;
      });

    // getEmployeeAttendance
    builder
      .addCase(getEmployeeAttendance.pending, (state) => {
        state.employeeDetail.isLoading = true;
        state.employeeDetail.error = null;
      })
      .addCase(getEmployeeAttendance.fulfilled, (state, action) => {
        state.employeeDetail.isLoading = false;
        state.employeeDetail.data = action.payload?.data || null;
      })
      .addCase(getEmployeeAttendance.rejected, (state, action) => {
        state.employeeDetail.isLoading = false;
        state.employeeDetail.error = action.payload;
      });

    // getDateWiseAttendance
    builder
      .addCase(getDateWiseAttendance.pending, (state) => {
        state.dateWise.isLoading = true;
        state.dateWise.error = null;
      })
      .addCase(getDateWiseAttendance.fulfilled, (state, action) => {
        state.dateWise.isLoading = false;
        state.dateWise.data = action.payload?.data || [];
      })
      .addCase(getDateWiseAttendance.rejected, (state, action) => {
        state.dateWise.isLoading = false;
        state.dateWise.error = action.payload;
      });

    // getAttendanceStatistics
    builder
      .addCase(getAttendanceStatistics.pending, (state) => {
        state.statistics.isLoading = true;
        state.statistics.error = null;
      })
      .addCase(getAttendanceStatistics.fulfilled, (state, action) => {
        state.statistics.isLoading = false;
        state.statistics.data = action.payload?.data || null;
      })
      .addCase(getAttendanceStatistics.rejected, (state, action) => {
        state.statistics.isLoading = false;
        state.statistics.error = action.payload;
      });

    // getDailySummary
    builder
      .addCase(getDailySummary.pending, (state) => {
        state.dailySummary.isLoading = true;
        state.dailySummary.error = null;
      })
      .addCase(getDailySummary.fulfilled, (state, action) => {
        state.dailySummary.isLoading = false;
        state.dailySummary.data = action.payload?.data || null;
      })
      .addCase(getDailySummary.rejected, (state, action) => {
        state.dailySummary.isLoading = false;
        state.dailySummary.error = action.payload;
      });
  },
});

export const { setFilters, clearFilters, clearEmployeeDetail } = attendanceSlice.actions;
export default attendanceSlice.reducer;
