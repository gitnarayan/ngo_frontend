import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../../lib/apiClient";

/* =======================
   Async Thunks
======================= */

export const createJob = createAsyncThunk(
  "job/createJob",
  async (payload, thunkAPI) => {
    try {
      const response = await apiClient.post("/job", payload);
      return { data: { ...response.data, id: response.data._id }, status: response.status };
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

export const getJobs = createAsyncThunk(
  "job/getJobs",
  async (_, thunkAPI) => {
    try {
      const response = await apiClient.get("/job");
      return { data: { ...response.data, jobs: response.data.jobs.map(job => ({ ...job, id: job._id })) }, status: response.status };
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

export const getJobById = createAsyncThunk(
  "job/getJobById",
  async (id, thunkAPI) => {
    try {
      const response = await apiClient.get(`/job/${id}`);
      return { data: { ...response.data, id: response.data._id }, status: response.status };
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

export const updateJob = createAsyncThunk(
  "job/updateJob",
  async ({ id, payload }, thunkAPI) => {
    try {
      const response = await apiClient.patch(`/job/${id}`, payload);
      return { data: { ...response.data, id: response.data._id }, status: response.status };
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

export const deleteJob = createAsyncThunk(
  "job/deleteJob",
  async (id, thunkAPI) => {
    try {
      const response = await apiClient.delete(`/job/${id}`);
      return { data: response.data, status: response.status };
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

export const updateJobStatus = createAsyncThunk(
  "job/updateJobStatus",
  async ({ id, status }, thunkAPI) => {
    try {
      const response = await apiClient.patch(`/job/${id}/status`, { status });
      return { data: { ...response.data, id: response.data._id }, status: response.status };
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

export const applyForJob = createAsyncThunk(
  "job/applyForJob",
  async ({ id, applicationData }, thunkAPI) => {
    try {
      const response = await apiClient.post(`/job/${id}/apply`, applicationData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return { data: response.data, status: response.status };
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

/* =======================
   Initial State
======================= */

const initialState = {
  jobs: [],
  currentJob: null,
  isLoading: false,
  error: null,
};

/* =======================
   Slice
======================= */

const jobSlice = createSlice({
  name: "job",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // CREATE JOB
      .addCase(createJob.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createJob.fulfilled, (state, action) => {
        state.isLoading = false;
        state.jobs.push({ ...action.payload.data, id: action.payload.data._id });
      })
      .addCase(createJob.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // GET ALL JOBS
      .addCase(getJobs.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getJobs.fulfilled, (state, action) => {
        state.isLoading = false;
        state.jobs = action.payload.data.jobs.map(job => ({ ...job, id: job._id }));
      })
      .addCase(getJobs.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // GET JOB BY ID
      .addCase(getJobById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getJobById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentJob = { ...action.payload.data, id: action.payload.data._id };
      })
      .addCase(getJobById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // UPDATE JOB
      .addCase(updateJob.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateJob.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.jobs.findIndex(
          (job) => job.id === action.payload.data.id
        );
        if (index !== -1) {
          state.jobs[index] = { ...action.payload.data, id: action.payload.data._id };
        }
      })
      .addCase(updateJob.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // DELETE JOB
      .addCase(deleteJob.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteJob.fulfilled, (state, action) => {
        state.isLoading = false;
        state.jobs = state.jobs.filter(
          (job) => job.id !== action.meta.arg
        );
      })
      .addCase(deleteJob.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // UPDATE JOB STATUS
      .addCase(updateJobStatus.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateJobStatus.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.jobs.findIndex(
          (job) => job.id === action.payload.data.id
        );
        if (index !== -1) {
          state.jobs[index] = { ...action.payload.data, id: action.payload.data._id };
        }
        if (state.currentJob && state.currentJob.id === action.payload.data.id) {
          state.currentJob = { ...action.payload.data, id: action.payload.data._id };
        }
      })
      .addCase(updateJobStatus.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export default jobSlice.reducer;
