"use client"

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useDispatch, useSelector } from 'react-redux';
import { getProjectDetails } from '@/store/features/project-slice';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import ProjectDetailsSkeleton from '@/components/skeleton/ProjectDetailsSkeleton'

export default function ProjectDetails({ id }) {
	const dispatch = useDispatch();
	const route = useRouter();
	const [ project, setProject ] = useState([]);


	console.log("Project ID - ", id);
	useEffect(() => {
		// console.log(id);
		dispatch(getProjectDetails(id));
	}, [ id ]);

	const projectDetails = useSelector((state) => state.projectSlice.projectDetails)
	// console.log(projectDetails);

	useEffect(() => {
		setProject(projectDetails?.data?.project);
	}, [ projectDetails ]);


	return (
		<>
			{projectDetails?.isLoading
				? <ProjectDetailsSkeleton />
				: <div className="p-6 space-y-6">
					<div className="flex gap-12">
						<Button variant='outline' className="mb-2" onClick={() => route.back()}><ArrowLeft /></Button>
						<h1 className="text-3xl font-bold tracking-tight underline outline-offset-2">Project Details</h1>
					</div>

					<Card>
						<CardHeader>
							<CardTitle className="text-2xl font-bold">{project?.basicInfo?.title}</CardTitle>
						</CardHeader>
						<CardContent className="space-y-2">
							<div className="text-muted-foreground">{project?.status?.toUpperCase()}</div>
							<div><strong>Organization:</strong> {project?.basicInfo?.organization}</div>
							<div><strong>Duration:</strong> {project?.basicInfo?.duration}</div>
							<div><strong>Total Cost:</strong> ₹{project?.basicInfo?.totalCost}</div>
						</CardContent>
					</Card>

					<Card>
						<CardHeader>
							<CardTitle>Contact & Summary</CardTitle>
						</CardHeader>
						<CardContent className="grid grid-cols-2 gap-4">
							<div><strong>Name:</strong> {project?.basicInfo?.name}</div>
							<div><strong>Designation:</strong> {project?.basicInfo?.designation}</div>
							<div><strong>Mobile:</strong> {project?.basicInfo?.mobile}</div>
							<div><strong>Email:</strong> {project?.basicInfo?.email}</div>
							<div className="col-span-2"><strong>About:</strong> {project?.basicInfo?.about}</div>
						</CardContent>
					</Card>

					<Card>
						<CardHeader><CardTitle>Location Details</CardTitle></CardHeader>
						<CardContent>
							<p>{project?.location?.village}, {project?.location?.block}, {project?.location?.district}, {project?.location?.state}</p>
							<p>{project?.location?.communityData}</p>
						</CardContent>
					</Card>

					<Card>
						<CardHeader><CardTitle>Problem Statement</CardTitle></CardHeader>
						<CardContent className="space-y-2">
							<p><strong>Executive Summary:</strong> {project?.problemStatement?.executiveSummary}</p>
							<p><strong>Statement:</strong> {project?.problemStatement?.problemStatement}</p>
							<p><strong>Direct Beneficiaries:</strong> {project?.problemStatement?.beneficiaryData}</p>
							<p><strong>Indirect Benefits:</strong> {project?.problemStatement?.indirectBenefits}</p>
						</CardContent>
					</Card>

					<Card>
						<CardHeader><CardTitle>Indicators</CardTitle></CardHeader>
						<CardContent className="space-y-2">
							<p><strong>Output:</strong> {project?.indicators?.outputIndicators}</p>
							<p><strong>Outcome:</strong> {project?.indicators?.outcomeIndicators}</p>
							<p><strong>Beneficiaries:</strong> {project?.indicators?.targetBeneficiaries}</p>
							<p><strong>Programs:</strong> {project?.indicators?.programsToBeConducted}</p>
						</CardContent>
					</Card>

					<Card>
						<CardHeader><CardTitle>Budget Breakdown</CardTitle></CardHeader>
						<CardContent className="space-y-4">
							{project?.budget?.budgetData?.sections.map(section => (
								<div key={section?.budgetHead} className="space-y-2">
									<h3 className="text-lg font-semibold text-primary">{section?.budgetHead}</h3>
									<Table>
										<TableHeader>
											<TableRow>
												<TableHead>Sr. No</TableHead>
												<TableHead>Particular</TableHead>
												<TableHead>Unit</TableHead>
												<TableHead>Rate</TableHead>
												<TableHead>Duration</TableHead>
												<TableHead>Total</TableHead>
											</TableRow>
										</TableHeader>
										<TableBody>
											{section?.items?.map(item => (
												<TableRow key={item?.srNo}>
													<TableCell>{item?.srNo}</TableCell>
													<TableCell>{item?.particular}</TableCell>
													<TableCell>{item?.unit}</TableCell>
													<TableCell>{item?.rate}</TableCell>
													<TableCell>{item?.duration}</TableCell>
													<TableCell>{item?.total}</TableCell>
												</TableRow>
											))}
										</TableBody>
									</Table>
									<p className="text-right font-semibold">Section Total: ₹{section?.sectionTotal}</p>
									<Separator />
								</div>
							))}
							<p><strong>Admin Charges ({project?.budget?.budgetData?.adminPercent}%):</strong> ₹{project?.budget?.budgetData?.adminAmount?.toFixed(3)}</p>
							<p><strong>Final Total:</strong> ₹{project?.budget?.budgetData?.finalTotal?.toFixed(3)}</p>
						</CardContent>
					</Card>

					<Card>
						<CardHeader><CardTitle>Attached PDF</CardTitle></CardHeader>
						<CardContent>
							<Button asChild variant="outline">
								<a href={project?.pdfUpload?.url} target="_blank" rel="noopener noreferrer">View Document</a>
							</Button>
						</CardContent>
					</Card>
				</div>
			}
		</>
	);
}
