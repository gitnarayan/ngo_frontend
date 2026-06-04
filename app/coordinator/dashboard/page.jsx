import React from 'react'
import CoordinatorDashboard from '@/components/Coordinator/Dashboard/Dashboard';
import AttendanceCard from '@/components/Common/Attendance/Attendance';

function page() {
	return (
		<>
			<AttendanceCard />
			<CoordinatorDashboard />
		</>
	)
}

export default page