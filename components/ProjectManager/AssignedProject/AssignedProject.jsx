"use client"

import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAssignedProject } from "@/store/features/project-slice"
import ProjectCardData from '@/components/Common/Projects/ProjectCardData'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

function AssignedProject() {
	const dispatch = useDispatch()
	const [ projectData, setProjectData ] = useState()
	const assignedProject = useSelector((state) => state.projectSlice.assignedProject)
	console.log("Project manager - ", assignedProject);

	useEffect(() => {
		dispatch(getAssignedProject());
	}, [ dispatch ])

	useEffect(() => {
		console.log(assignedProject?.data?.project?.results);
		setProjectData(assignedProject?.data?.project?.results)
	}, [ assignedProject ])

	return (
		<>
			<div className="flex items-center justify-between mb-6">
				<div>
					<h1 className="text-3xl font-bold tracking-tight">Assign Projects</h1>
					<p className="text-muted-foreground">
						Manage and monitor all Projects
					</p>
				</div>
			</div>
			<div className='grid gap-4 md:grid-cols-2 xl:grid-cols-3'>
				{projectData?.map((value, ind) => (
					<div className='relative'>
						<ProjectCardData data={value} />
						<Link href={`/project-manager/task-assign/${value._id}`} >
							<Badge variant='active' className='cursor-pointer absolute right-3 top-4'>
								Assign task
							</Badge>
						</Link>
					</div>
				))}
			</div >
		</>
	)
}

export default AssignedProject