import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./features/auth-slice";
import projectSlice from "./features/project-slice";
import milestoneSlice from "./features/milestone-slice";
import UserSlice from "./features/users-slice";
import CoordinatorSlice from "./coordinator/coordinator-slice";
import EmployeeSlice from "./employee/employee-slice";
import CommonSlice from "./features/Common-slice";
import employeeTaskSlice from "./employee/employeeTask-slice";
import adminSlice from "./admin/admin-slice";
import jobSlice from "./hr/job-slice";
import attendanceSlice from "./hr/attendance-slice";
import dashboardslice from "./features/dashboardslice"
export const store = configureStore({
	reducer: {
		auth: authSlice,
		projectSlice: projectSlice,
		milestone: milestoneSlice,
		userSlice: UserSlice,
		coordinator: CoordinatorSlice,
		CommonSlice: CommonSlice,
		// employee
		employeeSlice: EmployeeSlice,
		employeeTask: employeeTaskSlice,

		// admin
		adminSlice: adminSlice,

		// hr
		job: jobSlice,
		attendance: attendanceSlice,
		admindashboard: dashboardslice
	}
});


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
