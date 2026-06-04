import React from 'react'
import ProjectAssign from '@/components/ProjectManager/ProjectAssign/ProjectAssign';

function page({ params }) {
	const id = params?.id;
	return (
		<>
			<ProjectAssign id={id} />
		</>
	)
}

export default page