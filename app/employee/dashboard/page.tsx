import React from "react";
import EmployeeDashboard from "@/components/Employee/Dashboard/Dashboard";
import AttendanceCard from "@/components/Common/Attendance/Attendance";

function page() {
  return (
    <>
      <AttendanceCard />
      <EmployeeDashboard />
    </>
  );
}

export default page;
