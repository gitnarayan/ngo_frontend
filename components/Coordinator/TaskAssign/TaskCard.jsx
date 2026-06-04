'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from "@/components/ui/button";
import { MoreVertical } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem, SelectLabel, SelectGroup } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { MultiSelect } from '@/components/ui/MultiSelect';
import moment from 'moment';
import { useDispatch, useSelector } from 'react-redux';
import { getAllRoles, getUserByRole } from '@/store/features/users-slice';
import { approveReschedule, cancelResidualTask, rejectReschedule } from '@/store/coordinator/coordinator-slice';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';


function TaskCard({ task }) {
	const dispatch = useDispatch();
	const { toast } = useToast();
	const [ dialogType, setDialogType ] = useState('');
	const [ isLoading, setIsLoading ] = useState(false);
	const [ selectedRole, setSelectedRole ] = useState('');
	const [ formData, setFormData ] = useState({
		startDateWithTime: '',
		endDateWithTime: '',
		assignedTo: '',
		assignedToHelper: [],
	});
	console.log("task-", task);

	const allRoles = useSelector((state) => state.userSlice.allRoles);
	const userByRole = useSelector((state) => state.userSlice.userByRole);
	useEffect(() => {
		if (selectedRole !== '') {
			dispatch(getUserByRole(selectedRole));
			setFormData((pre) => ({ ...pre, assignedToHelper: [] }));
		}
	}, [ selectedRole ]);

	useEffect(() => {
		dispatch(getAllRoles());
	}, [ dispatch ]);

	const handleOptionClick = (type) => {
		if (type === 'approveReschedule') {
			setFormData({
				startDateWithTime: task?.suggestedDate || '',
				endDateWithTime: task?.endDateWithTime || '',
				assignedToHelper: task?.assignedToHelper?.map(h => h._id) || [],
				assignedTo: task?.assignedTo?._id || ''
			});
			setSelectedRole(task?.assignedTo?.role)
		}
		setDialogType(type);
	};

	const helperOptions = userByRole?.data?.results?.map(helper => ({
		label: helper.name,
		value: helper._id
	})) || [];


	const handleSubmit = async () => {
		const id = task?._id

		try {
			setIsLoading(true)
			const res = await dispatch(approveReschedule({ id, formData })).unwrap();
			console.log(res);
			if (res.status === 200) {
				toast({ variant: "success", description: "Submit Successfully" });
				setFormData({
					startDateWithTime: '',
					endDateWithTime: '',
					assignedTo: '',
					assignedToHelper: [],
				});
			}
		} catch (error) {
			console.log(error);
			toast({ variant: "destructive", description: error?.message || "Assign Failed!" });
		} finally {
			setDialogType('');
			setIsLoading(false)
		}
	};


	const confirmationDialog = async () => {
		try {
			const res = await dispatch(rejectReschedule(task?._id)).unwrap();
			console.log(res);
		} catch (error) {
			console.log(error);
		}
		setDialogType('');
	}

	const confirmationCancelTask = async () => {
		const data = { approve: true }
		const id = task?._id

		try {
			setIsLoading(true)
			const res = await dispatch(cancelResidualTask({ id, data })).unwrap();
			console.log(res);
			if (res.status === 200) {
				toast({ variant: "success", description: "Cancel Successfully" });
			}
		} catch (error) {
			console.log(error);
			toast({ variant: "destructive", description: error?.message || "Assign Failed!" });
		} finally {
			setIsLoading(false)
			setDialogType('');

		}
	}

	return (
		<>
			<Card key={task?._id} className="shadow-md border relative">
				{/* Three-dot menu */}
				<div className="absolute top-2 right-2">
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button variant="ghost" size="icon" className="h-6 w-6 p-0">
								<MoreVertical className="w-4 h-4" />
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent align="end">
							{task?.rescheduleHistory &&
								<DropdownMenuItem onClick={() => handleOptionClick('rescheduleHistory')}>Reschedule History</DropdownMenuItem>
							}
							{task?.cancellationReview &&
								<DropdownMenuItem onClick={() => handleOptionClick('cancelledHistory')}> Cancelled History</DropdownMenuItem>
							}
							{task?.activityConducted === 'reschedule' && <>
								<DropdownMenuItem onClick={() => handleOptionClick('approveReschedule')}>Approve Reschedule</DropdownMenuItem>
								<DropdownMenuItem onClick={() => handleOptionClick('rejectReschedule')}>Reject Reschedule</DropdownMenuItem>
							</>}
							{(task?.activityConducted === 'inProgress' || task?.activityConducted === 'conducted' || task?.activityConducted === 'completed') &&
								<DropdownMenuItem onClick={() => handleOptionClick('checkProgress')}>Check Progress</DropdownMenuItem>}

							{task?.activityConducted === 'cancel' && <>
								<DropdownMenuItem onClick={() => handleOptionClick('acceptReschedule')}>Accept Canceration</DropdownMenuItem>
								<DropdownMenuItem onClick={() => handleOptionClick('rejectCanceration')}>Reject  Canceration</DropdownMenuItem>
							</>}
							{(task?.activityConducted === "pending" || task?.activityConducted === 'reschedule') && <>
								<DropdownMenuItem onClick={() => handleOptionClick('cancelTask')}>Cancel Task</DropdownMenuItem>
								{/* <DropdownMenuItem onClick={() => handleOptionClick('rescheduleHistory')}>Reschedule History</DropdownMenuItem> */}
							</>}
						</DropdownMenuContent>
					</DropdownMenu>
				</div>

				<CardHeader>
					<CardTitle className="text-lg font-semibold">
						{task?.projectId.basicInfo.title} - {task?.projectActivityId.activityName}
					</CardTitle>
				</CardHeader>

				<CardContent className="space-y-2 text-sm">
					<div className={`${(task.activityConducted === 'reschedule' || task.rescheduleStatus === 'rejected') && 'border px-3 py-2 rounded-md'}`}>
						<div className="flex gap-4 mb-2">
							<span className="font-medium">Status:</span>
							<Badge variant={`${task?.activityConducted === 'cancelled' ? 'destructive' : task?.activityConducted == 'reschedule' ? 'alert' : task?.activityConducted === 'conducted' ? 'active' : task?.activityConducted === 'completed' ? 'success' : 'secondary'}`}
								className={`capitalize ${task.activityConducted === 'inProgress' && 'bg-sky-500 text-white hover:bg-sky-600'}`}>
								{task?.activityConducted}
							</Badge>
						</div>
						{task.rescheduleStatus &&
							<div className="flex gap-4 mb-1">
								<span className="font-medium">Reschedule Status: </span>
								<p className={`capitalize font-semibold ${task.rescheduleStatus === 'approved' ? 'text-green-500 ' : 'text-red-500 '}`}>{task.rescheduleStatus}</p>
							</div>}

						{(task.activityConducted === 'reschedule' || task.rescheduleStatus === 'rejected') && <>
							<span className="font-medium">Suggest Date : </span>
							<span className={`text-red-500 ${task.rescheduleStatus === 'rejected' && 'line-through'}`}>{moment(task?.suggestedDate).format('DD-MMMM-YYYY')}</span></>}

						{task?.activityReason && <div className='rounded mt-2'>
							<p><span className="font-medium">Reason: </span> <span className='text-red-500'>{task?.activityReason}</span></p>
						</div>}

					</div>

					<div>
						<p><span className="font-medium">Project:</span> {task?.projectId.basicInfo.title}</p>
						<p><span className="font-medium">Awareness Type:</span> {task?.awarenessType}</p>
					</div>

					<div>
						<p><span className="font-medium">Assigned By:</span> {task?.assignedBy.name} ({task?.assignedBy.email})</p>
						<p><span className="font-medium">Assigned To:</span> {task?.assignedTo.name} ({task?.assignedTo.email})</p>
					</div>

					<div>
						<p className="font-medium">Helpers:</p>
						<ul className="list-disc list-inside ml-4">
							{task?.assignedToHelper.map(helper => (
								<li key={helper._id}>{helper.name} ({helper.email})</li>
							))}
						</ul>
					</div>

					<div>
						<p><span className="font-medium">SPOC:</span> {task?.spocUser.name} ({task?.spocUser.mobile})</p>
						<p><span className="font-medium">Engagement:</span> {task?.spocUser.natureOfEngagement}</p>
					</div>

					<div>
						<p><span className="font-medium">Address:</span> {task?.address}</p>
						<p><span className="font-medium">ZIP Code:</span> {task?.zipCode}</p>
					</div>

					<div>
						<p><span className="font-medium">Start:</span> {new Date(task?.startDateWithTime).toLocaleString()}</p>
						<p><span className="font-medium">End:</span> {new Date(task?.endDateWithTime).toLocaleString()}</p>
					</div>

					<div className="text-xs text-muted-foreground">
						<p>Created: {new Date(task?.createdAt).toLocaleString()}</p>
						<p>Updated: {new Date(task?.updatedAt).toLocaleString()}</p>
					</div>
				</CardContent>


			</Card >

			{/* Modal Form for Approve Reschedule */}
			<Dialog Dialog open={dialogType === 'approveReschedule'} onOpenChange={() => setDialogType('')}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Approve Reschedule</DialogTitle>
					</DialogHeader>

					<div className="space-y-4">
						<div>
							<Label>Start Date & Time</Label>
							<Input
								type="datetime-local"
								value={formData.startDateWithTime?.slice(0, 16)}
								onChange={e => setFormData({ ...formData, startDateWithTime: new Date(e.target.value).toISOString() })}
							/>
						</div>

						<div>
							<Label>End Date & Time</Label>
							<Input
								type="datetime-local"
								value={formData.endDateWithTime?.slice(0, 16)}
								onChange={e => setFormData({ ...formData, endDateWithTime: new Date(e.target.value).toISOString() })}
							/>
						</div>

						<div>
							<Label>Select Role</Label>
							<Select onValueChange={value => setSelectedRole(value)}>
								<SelectTrigger>
									<SelectValue placeholder="Select project" />
								</SelectTrigger>
								<SelectContent>
									{allRoles?.data?.roles && allRoles?.data?.roles?.map((value) => (
										<SelectItem value={value?.value}>{value?.name}</SelectItem>
									))}
								</SelectContent>
							</Select>
						</div>

						<div>
							<Label>Assigned To</Label>
							<Select value={formData.assignedTo}
								onValueChange={value => setFormData({ ...formData, assignedTo: value })}
							>
								<SelectTrigger>
									<SelectValue placeholder="Select user" />
								</SelectTrigger>
								<SelectContent>
									{userByRole?.data?.results?.length === 0 ? (
										<SelectGroup>
											<SelectLabel>First select a role</SelectLabel>
										</SelectGroup>
									) : (
										userByRole?.data?.results?.map(user => (
											<SelectItem key={user._id} value={user._id}>
												{user.name}
											</SelectItem>
										))
									)}
								</SelectContent>
							</Select>
						</div>

						<div>
							<Label>Assign Helpers</Label>
							<MultiSelect
								options={helperOptions}
								value={formData.assignedToHelper}
								onChange={(selected) =>
									setFormData({ ...formData, assignedToHelper: selected })
								}
							/>
						</div>

						<div className="flex justify-end pt-4">
							<Button onClick={handleSubmit} disabled={isLoading}> {isLoading ? 'Approving...' : 'Approve'} </Button>
						</div>
					</div>
				</DialogContent>
			</Dialog >

			{/* Modal Form for Approve Reschedule */}
			< Dialog open={dialogType === 'rescheduleHistory'} onOpenChange={() => setDialogType('')}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Reschedule History</DialogTitle>
					</DialogHeader>

					<ScrollArea className="max-h-[70vh]">
						<div className="space-y-4">
							<div className='flex gap-2'>
								<Label className="text-sm text-gray-500">Approved By: </Label>
								<div className="text-base">{task?.rescheduleHistory?.approvedBy?.name} ({task?.rescheduleHistory?.approvedBy?.name})</div>
							</div>

							<div className='flex gap-2'>
								<Label className="text-sm text-gray-500">Approved At: </Label>
								<div className="text-base">
									{moment(task?.rescheduleHistory?.approvedAt).format('DD-MMMM-YYYY / HH:MM:A')}
								</div>
							</div>

							<div className='flex gap-2'>
								<Label className="text-sm text-gray-500">Status: </Label>
								<p className={`capitalize ${task?.rescheduleHistory?.status === "approved" ? "text-green-500" : "text-gray-5000"}`}>
									{task.rescheduleHistory?.status}
								</p>
							</div>
						</div>
					</ScrollArea>
				</DialogContent>
			</Dialog >

			{/* cancelledHistory */}
			< Dialog open={dialogType === 'cancelledHistory'} onOpenChange={() => setDialogType('')}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Cancelled History</DialogTitle>
					</DialogHeader>

					<ScrollArea className="max-h-[70vh]">
						<div className="space-y-4">
							<div className='flex gap-2'>
								<Label className="text-sm text-gray-500">Approved By: </Label>
								<div className="text-base">{task?.cancelledHistory?.actedBy?.name} ({task?.cancelledHistory?.actedBy?.email})</div>
							</div>

							<div className='flex gap-2'>
								<Label className="text-sm text-gray-500">Approved At: </Label>
								<div className="text-base">
									{moment(task?.cancelledHistory?.actedAt).format('DD-MMMM-YYYY / HH:MM:A')}
								</div>
							</div>

							<div className='flex gap-2'>
								<Label className="text-sm text-gray-500">Status: </Label>
								<p className={`capitalize ${task?.cancelledHistory?.status === "approved" ? "text-green-500" : "text-gray-5000"}`}>
									{task.cancelledHistory?.status}
								</p>
							</div>
						</div>
					</ScrollArea>
				</DialogContent>
			</Dialog >

			{/* Modal Form for Approve Reschedule */}
			< Dialog open={dialogType === 'checkProgress'} onOpenChange={() => setDialogType('')}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Daily Activity History</DialogTitle>
					</DialogHeader>

					<div className="p-4 space-y-6">
						<ScrollArea className="h-[70vh]">
							{task?.dailyHistory?.map((entry) => (
								<Card key={entry._id} className="mb-6">
									<CardContent className="space-y-4 p-4">
										<div className="flex justify-between items-center">
											<p className="text-md font-semibold">Date: {moment(entry.date).format('DD-MMMM-YYYY')}</p>
											<p className="text-sm text-muted-foreground">Beneficiaries: {entry.numberOfBeneficiaries}</p>
										</div>
										<p className="text-sm text-muted-foreground">Today Status: <span className='text-green-500'> {entry.status}</span></p>
										{/* <Badge variant="active" className="capitalize">{entry.status}</Badge> */}
										<div>
											<p className="font-medium">Description:</p>
											<p className="text-muted-foreground">{entry.description.join(", ")}</p>
										</div>
										<div>
											<p className="font-medium mb-1">Activity Images:</p>
											<div className="flex gap-2 overflow-x-auto">
												{entry?.activityImage?.map((img, idx) => (
													<img
														key={idx}
														src={img}
														alt={`img ${idx}`}
														className="h-28 w-28 object-cover rounded border text-gray-400"
													/>
												))}
											</div>
										</div>
										<div>
											<p className="font-medium mb-1">Other Documents:</p>
											<div className="flex gap-2 overflow-x-auto">
												{entry?.otherDocuments?.map((doc, idx) => (
													<a
														key={idx}
														href={doc}
														target="_blank"
														rel="noopener noreferrer"
													>
														<img
															src={doc}
															alt={`doc ${idx}`}
															className="h-20 w-28 rounded border text-gray-400"
														/>
													</a>
												))}
											</div>
										</div>
										<div className="text-sm text-muted-foreground">
											Activity Started At: {moment(entry?.activityStartedAt).format('DD-MMMM-YYYY / HH:MM:A')}<br />
											{entry?.activityEndedAt && `Activity Ended At: ${moment(entry?.activityEndedAt).format('DD-MMMM-YYYY / HH:MM:A')}`}
										</div>
									</CardContent>
								</Card>
							))}
						</ScrollArea>
					</div>
				</DialogContent>
			</Dialog >

			{/* Confirmation Modal for Reject / Accept actions */}
			< Dialog open={[ 'rejectReschedule', 'acceptReschedule', 'rejectCancellation' ].includes(dialogType)} onOpenChange={() => setDialogType('')}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Are you sure?</DialogTitle>
					</DialogHeader>

					<div className="space-y-4">
						<p className="text-muted-foreground">
							You're about to <strong>{dialogType.replace(/([A-Z])/g, ' $1')}</strong>. This action cannot be undone.
						</p>

						<div className="flex justify-end gap-2 pt-4">
							<Button variant="outline" onClick={() => setDialogType('')}>Cancel</Button>
							<Button
								variant="destructive"
								onClick={confirmationDialog}
								disabled={isLoading}
							>
								Yes, Confirm
							</Button>
						</div>
					</div>
				</DialogContent>
			</Dialog >

			{/*cancelTask  */}
			< Dialog open={dialogType === 'cancelTask'} onOpenChange={() => setDialogType('')}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Are you sure?</DialogTitle>
					</DialogHeader>

					<div className="space-y-4">
						<p className="text-muted-foreground">
							You're about to <strong>{dialogType.replace(/([A-Z])/g, ' $1')}</strong>. This action cannot be undone.
						</p>

						<div className="flex justify-end gap-2 pt-4">
							<Button variant="outline" onClick={() => setDialogType('')}>Cancel</Button>
							<Button
								variant="destructive"
								onClick={confirmationCancelTask}
								disabled={isLoading}
							>
								Yes, Confirm
							</Button>
						</div>
					</div>
				</DialogContent>
			</Dialog >

		</>
	)
}

export default TaskCard