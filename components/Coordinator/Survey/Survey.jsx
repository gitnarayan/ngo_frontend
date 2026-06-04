'use client';

import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { MultiSelects } from "@/components/ui/MultiSelects";
import { getEmployeeList } from "@/store/features/users-slice"
import { assignSurvey, createSurveyList, downloadSurvey, getSurveyList, updateSurveyList } from "@/store/features/Common-slice";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogTrigger, } from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast";
import { MoreVertical } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

export default function Survey() {
	const dispatch = useDispatch();
	const { toast } = useToast();
	const [ serverName, setServerName ] = useState("");
	const [ isLoading, setIsLoading ] = useState(false);
	const [ formUrl, setFormUrl ] = useState("");
	const [ surveyId, setSurveyId ] = useState("");
	const [ surveys, setSurveys ] = useState([]);

	const [ loading, setLoading ] = useState({
		surveyLoading: false,
		updateLoading: false
	});

	const [ isUpdateDialogOpen, setIsUpdateDialogOpen ] = useState(false);
	const [ isAssignDialogOpen, setIsAssignDialogOpen ] = useState(false);
	const [ selectedEmployees, setSelectedEmployees ] = useState([]);

	const [ createSurvey, setCreateSurvey ] = useState({
		name: "",
		startDate: "",
		endDate: "",
		formUrl: ""
	});

	const [ updateSurvey, setUpdateSurvey ] = useState({
		name: "",
		startDate: "",
		endDate: "",
		formUrl: ""
	});

	useEffect(() => {
		dispatch(getEmployeeList());
		dispatch(getSurveyList());
	}, [ dispatch ]);

	const employees = useSelector((state) => state.userSlice.employeeList);
	const surveyList = useSelector((state) => state.CommonSlice.surveyList);
	// console.log(surveyList);
	// console.log(surveys);
	// console.log("loading.surveyLoading-", loading.surveyLoading);

	useEffect(() => {
		setSurveys(surveyList?.data?.results)
	}, [ surveyList ])

	const [ assignSurveyId, setAssignSurveyId ] = useState("");

	const handleSubmit = async (e) => {
		e.preventDefault();
		const userID = { assignedTo: selectedEmployees }
		// console.log(assignSurveyId);
		// console.log({ assignSurveyId, userID });
		try {
			setLoading({ ...loading, surveyLoading: true })
			const res = await dispatch(assignSurvey({ id: assignSurveyId, userID })).unwrap();
			console.log("res-", res);
			if (res.status === 200) {
				toast({ variant: "success", description: "Survey Assigned Successfully" });
				setIsAssignDialogOpen(false); // Close dialog after successful assignment
				setSelectedEmployees([]); // Reset selected employees
			}
		} catch (error) {
			console.log(error);
			toast({ variant: "destructive", description: error?.message || "Assignment Failed!" });
		} finally {
			setLoading({ ...loading, surveyLoading: false })
		}
	};


	const handleDownload = async (name, svitechId) => {
		setIsLoading(true)
		const params = { surveyName: name, coordinatorId: svitechId }
		const result = await dispatch(downloadSurvey(params)).unwrap();
		if (result.status === 200) {
			setIsLoading(false)
			// const blob = result.payload;
			const blob = result.data;
			console.log("Blob type:", blob.type);

			const url = window.URL.createObjectURL(new Blob([ blob ]));
			const link = document.createElement("a");
			link.href = url;
			link.setAttribute("download", "survey-data.xlsx");
			document.body.appendChild(link);
			link.click();
			link.remove();
		} else {
			console.error("Download failed:", result.payload);
		}
	};

	const handleCreateSubmit = (e) => {
		e.preventDefault();
		console.log(createSurvey);

		try {
			setLoading({ ...loading, surveyLoading: true })
			const res = dispatch(createSurveyList(createSurvey)).unwrap();
			// console.log("res-", res);
			if (res.status === 201) {
				toast({ variant: "success", description: "Create Successfully" });
			}
		} catch (error) {
			console.log(error);
			toast({ variant: "destructive", description: error?.message || "Create Failed!" });
		} finally {
			setLoading({ ...loading, surveyLoading: false })
		}
	}

	const handleEdit = (survey) => {
		console.log(survey);
		setSurveyId(survey._id);
		setUpdateSurvey({
			name: survey.name,
			formUrl: survey.formUrl,
			startDate: new Date(survey.startDate).toISOString().split('T')[ 0 ],
			endDate: new Date(survey.endDate).toISOString().split('T')[ 0 ]
		});
		setIsUpdateDialogOpen(true);
	}

	const handleUpdateSubmit = async (e) => {
		e.preventDefault();
		console.log(updateSurvey);

		try {
			setLoading({ ...loading, updateLoading: true })
			// TODO: Add update survey API call here
			console.log({ surveyId, updateSurvey });
			const res = await dispatch(updateSurveyList({ surveyId, updateSurvey })).unwrap();
			// console.log("res-", res);
			if (res.status === 200) {
				toast({ variant: "success", description: "Updated Successfully" });
				setIsUpdateDialogOpen(false); // Close the dialog after successful update
			}
		} catch (error) {
			console.log(error);
			toast({ variant: "destructive", description: error?.message || "Update Failed!" });
		} finally {
			setLoading({ ...loading, updateLoading: false })
			setSurveyId('');
		}
	}


	const handleAssign = (id) => {
		console.log(id);
		setAssignSurveyId(id);
		setIsAssignDialogOpen(true);
	}

	return (
		<>
			<div className="flex gap-6 justify-end mt-8">
				{/* <Button variant='outline' onClick={handleDownload} disabled={isLoading}>
					{isLoading ? "Downloading..." : "Export to Excel"}
				</Button> */}

				<Dialog>
					<DialogTrigger asChild>
						<Button variant='secondary'>
							Create Survey Form
						</Button>
					</DialogTrigger>
					<DialogContent className="p-4 sm:max-w-[425px]">
						<p>Fill this form</p>
						<Card className="p-2">
							<CardContent className="p-2">
								<form onSubmit={handleCreateSubmit} className="space-y-4">
									<div>
										<Label>Survey Name</Label>
										<Input
											value={createSurvey.name}
											onChange={(e) => setCreateSurvey({ ...createSurvey, name: e.target.value })}
											placeholder="Enter survey name"
											required
										/>
									</div>

									<div>
										<Label>Form URL</Label>
										<Input
											type="url"
											value={createSurvey.formUrl}
											onChange={(e) => setCreateSurvey({ ...createSurvey, formUrl: e.target.value })}
											placeholder="https://your-form-url.com"
											required
										/>
									</div>

									<div>
										<Label>Start Date</Label>
										<Input
											type="date"
											value={createSurvey.startDate}
											onChange={(e) => setCreateSurvey({ ...createSurvey, startDate: e.target.value })}
											placeholder="Enter survey name"
											required
										/>
									</div>

									<div>
										<Label>End Date</Label>
										<Input
											type="date"
											value={createSurvey.endDate}
											onChange={(e) => setCreateSurvey({ ...createSurvey, endDate: e.target.value })}
											placeholder="Enter survey name"
											required
										/>
									</div>
									<Button type="submit" className="w-full" disabled={loading.surveyLoading}>Submit</Button>
								</form>
							</CardContent>
						</Card>
					</DialogContent>
				</Dialog>

				<Dialog open={isAssignDialogOpen} onOpenChange={setIsAssignDialogOpen}>
					<DialogContent className="p-4 sm:max-w-[425px]">
						<p>Fill this form</p>
						<Card className="p-2">
							<CardContent className="p-2">
								<form onSubmit={handleSubmit} className="space-y-4">
									<div>
										<Label className="mb-2">Select Employees</Label>
										{employees?.data?.results?.length > 0 &&
											<MultiSelects
												options={employees?.data?.results?.map((emp) => ({
													label: `${emp?.name} (${emp?.email})`,
													value: emp?._id,
												}))}
												selected={selectedEmployees}
												onChange={setSelectedEmployees}
											/>}
									</div>

									<Button type="submit" className="w-full">Submit</Button>
								</form>
							</CardContent>
						</Card>
					</DialogContent>
				</Dialog>

				{/* Update Survey Dialog */}
				<Dialog open={isUpdateDialogOpen} onOpenChange={setIsUpdateDialogOpen}>
					<DialogContent className="p-4 sm:max-w-[240px]">
						<p>Update Survey Form</p>
						<Card className="p-2">
							<CardContent className="p-2">
								<form onSubmit={handleUpdateSubmit} className="space-y-4">
									<div>
										<Label>Survey Name</Label>
										<Input
											value={updateSurvey.name}
											onChange={(e) => setUpdateSurvey({ ...updateSurvey, name: e.target.value })}
											placeholder="Enter survey name"
											required
										/>
									</div>

									<div>
										<Label>Form URL</Label>
										<Input
											type="url"
											value={updateSurvey.formUrl}
											onChange={(e) => setUpdateSurvey({ ...updateSurvey, formUrl: e.target.value })}
											placeholder="https://your-form-url.com"
											required
										/>
									</div>

									<div>
										<Label>Start Date</Label>
										<Input
											type="date"
											value={updateSurvey.startDate}
											onChange={(e) => setUpdateSurvey({ ...updateSurvey, startDate: e.target.value })}
											required
										/>
									</div>

									<div>
										<Label>End Date</Label>
										<Input
											type="date"
											value={updateSurvey.endDate}
											onChange={(e) => setUpdateSurvey({ ...updateSurvey, endDate: e.target.value })}
											required
										/>
									</div>
									<Button type="submit" className="w-full" disabled={loading.updateLoading}>
										{loading.updateLoading ? "Updating..." : "Update Survey"}
									</Button>
								</form>
							</CardContent>
						</Card>
					</DialogContent>
				</Dialog>

			</div >

			<div className="border p-4 mt-10">
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>Survey Name</TableHead>
							<TableHead>Date</TableHead>
							{/* <TableHead>End Date</TableHead> */}
							<TableHead>Form Link</TableHead>
							<TableHead>Created By</TableHead>
							<TableHead>Responses</TableHead>
							<TableHead>Status</TableHead>
							<TableHead className="text-right">Actions</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{surveys?.map((survey) => (
							<TableRow key={survey._id}>
								<TableCell>{survey.name}</TableCell>
								<TableCell>
									<p>{new Date(survey.startDate).toLocaleDateString()}</p>
									<p>{new Date(survey.endDate).toLocaleDateString()}</p>
								</TableCell>
								<TableCell>
									<a href={survey.formUrl} target="_blank" className="text-blue-600 underline">Open Form</a>
								</TableCell>
								<TableCell>
									<div>{survey.createdBy.name}</div>
									<div className="text-muted-foreground text-sm">{survey.createdBy.email}</div>
								</TableCell>
								<TableCell>{survey.responses}</TableCell>
								<TableCell>
									<Badge variant={survey.status === 'active' ? 'default' : 'secondary'}>
										{survey.status}
									</Badge>
								</TableCell>
								<TableCell>
									<DropdownMenu>
										<DropdownMenuTrigger asChild>
											<Button variant="ghost" size="icon">
												<MoreVertical className="w-4 h-4" />
											</Button>
										</DropdownMenuTrigger>
										<DropdownMenuContent align="end">
											<DropdownMenuItem onClick={() => handleDownload(survey?.name, survey?.createdBy?.svitechId)}>Export to Excel</DropdownMenuItem>
											<DropdownMenuItem onClick={() => handleEdit(survey)}>Update Survey</DropdownMenuItem>
											<DropdownMenuItem onClick={() => handleAssign(survey._id)}>Assign Survey</DropdownMenuItem>
										</DropdownMenuContent>
									</DropdownMenu>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</div>

		</>
	);
}
