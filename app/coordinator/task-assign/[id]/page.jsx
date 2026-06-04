import React from 'react'
import TaskAssignPage from '@/components/Coordinator/TaskAssign/TaskAssignPage'

async function page({ params }) {
	const id = params?.id;

	return (
		<>
			<TaskAssignPage id={id} />
		</>
	)
}

export default page;
