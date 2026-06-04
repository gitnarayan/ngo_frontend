'use client';

import React, { useEffect, useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem, SelectLabel, SelectGroup } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { format } from 'date-fns';
import { CalendarIcon, ChevronDownIcon, Plus } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { getActivity } from '@/store/features/milestone-slice';
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut, } from "@/components/ui/command"
import { getAllRoles, getUserByRole } from '@/store/features/users-slice';
import { assignTask } from '@/store/coordinator/coordinator-slice';
import { useToast } from '@/hooks/use-toast';
import { getSpocPerson } from '@/store/features/Common-slice';
import AddSpocPerson from './SpocPersonAdd';
import { getAssignProject } from '@/store/features/project-slice';

export default function TaskAssign({ id }) {
	const dispatch = useDispatch();
	const { toast } = useToast();
	const [ startDate, setStartDate ] = useState(new Date());
	const [ startTime, setStartTime ] = useState();
	const [ endDate, setEndDate ] = useState(new Date());
	const [ endTime, setEndTime ] = useState();
	const [ activity, setActivity ] = useState();
	const [ open, setOpen ] = useState(false);
	const [ selectedActivity, setSelectedActivity ] = useState('');
	const [ selectedSpocPerson, setSelectedSpocPerson ] = useState('');
	const [ spocOpen, setSpocOpen ] = useState(false);
	const [ selectedRole, setSelectedRole ] = useState('');
	const [ assignedSuccess, setAssignedSuccess ] = useState('');
	const [ isLoading, setIsLoading ] = useState(false);
	const [ addSpocDialogOpen, setAddSpocDialogOpen ] = useState(false);
	const [ spocAddSuccess, setSpocAddSuccess ] = useState('');
	const [ formData, setFormData ] = useState({
		description: '',
		assignedTo: '',
		assignedToHelper: [],
		projectId: id,
		activityId: '',
		workType: '',
		awarenessType: "",
		spocUser: '',
		isBeneficiariesRequired: "",
		address: '',
		zipCode: '',
	});

	const allActivity = useSelector((state) => state.milestone.allActivity);
	const allRoles = useSelector((state) => state.userSlice.allRoles);
	const userByRole = useSelector((state) => state.userSlice.userByRole);
	const spocPerson = useSelector((state) => state.CommonSlice.spocPerson);
	const assignEmpOprProject = useSelector((state) => state.projectSlice.assignEmpOprProject);

	console.log(assignEmpOprProject?.data);

	useEffect(() => {
		if (selectedRole !== '') {
			dispatch(getUserByRole(selectedRole));
			setFormData((pre) => ({ ...pre, assignedToHelper: [] }));
		}
	}, [ dispatch, selectedRole ]);

	useEffect(() => {
		dispatch(getActivity());
		dispatch(getAllRoles());
		dispatch(getSpocPerson({
			limit: 50
		}));
		dispatch(getAssignProject(id));
	}, [ dispatch, id ]);

	useEffect(() => {
		setActivity(allActivity?.data?.projectActivity);
	}, [ allActivity ]);

	const handleChange = (field, value, nested = false) => {
		if (nested) {
			setFormData(prev => ({
				...prev, address: { ...prev.address, [ field ]: value }
			}));
		} else {
			setFormData(prev => ({ ...prev, [ field ]: value }));
		}
		setAssignedSuccess('');
	};

	function combineDateAndTime(date, time) {
		if (!date || !time) return '';
		const [ hours, minutes ] = time.split(':');
		const combined = new Date(date);
		combined.setHours(Number(hours), Number(minutes), 0, 0);
		return combined;
	}

	const handleSubmit = async (e) => {
		e.preventDefault();

		// Prevent submission if SPOC person dialog is open
		if (addSpocDialogOpen) {
			return;
		}

		const startDateTime = combineDateAndTime(startDate, startTime);
		const endDateTime = combineDateAndTime(endDate, endTime);

		console.log("startDate- ", startDateTime);
		console.log("endDate- ", endDateTime);

		const payload = {
			...formData,
			startDateWithTime: startDateTime ? format(startDateTime, 'yyyy-MM-dd HH:mm') : '',
			endDateWithTime: endDateTime ? format(endDateTime, 'yyyy-MM-dd HH:mm') : '',
		};

		console.log('Submitting Task:', payload);

		try {
			setIsLoading(true)
			const res = await dispatch(assignTask(payload)).unwrap();
			console.log(res);
			if (res.status === 201) {
				toast({ variant: "success", description: "Assigned Successfully" });
				setAssignedSuccess('Assigned Successfully');
				setFormData({
					description: '',
					assignedTo: '',
					assignedToHelper: [],
					projectId: id,
					activityId: '',
					awarenessType: "",
					spocUser: '',
					isBeneficiariesRequired: "",
					address: '',
					zipCode: '',
				});
				setSelectedActivity('');
				setSelectedSpocPerson('');
				setStartTime('');
				setEndTime('');
			}
		} catch (error) {
			console.log(error);
			toast({ variant: "destructive", description: error?.message || "Assign Failed!" });
		} finally {
			setIsLoading(false)
		}
	};

	const handleSpocPersonAdded = () => {
		// Refresh SPOC person list after adding new one
		dispatch(getSpocPerson({
			limit: 50
		}));
		setAddSpocDialogOpen(false);
		// Reset SPOC person selection and form data
		setSelectedSpocPerson('');
		setFormData(prev => ({ ...prev, spocUser: '' }));

		// Show success message
		setSpocAddSuccess('SPOC Person added successfully!');
		setTimeout(() => setSpocAddSuccess(''), 3000);
	};

	return (
		<>
			{/* <ProjectBasicData /> */}
			<div className="container mx-auto mt-10 p-6 bg-white rounded-2xl shadow-md space-y-6 border">
				<h2 className="text-2xl font-bold">Assign Daily Task</h2>

				<form onSubmit={handleSubmit} className="w-full space-y-4 lg:space-y-0 lg:grid grid-cols-2 gap-4" onClick={(e) => {
					// Prevent form submission when clicking inside the form if SPOC dialog is open
					if (addSpocDialogOpen) {
						e.preventDefault();
						e.stopPropagation();
					}
				}}>
					{/* Project Select */}
					{/* <div>
						<Label>Select Role</Label>
						<Select onValueChange={value => setSelectedRole(value)} required>
							<SelectTrigger>
								<SelectValue placeholder="Select project" />
							</SelectTrigger>
							<SelectContent>
								{allRoles?.data?.roles && allRoles?.data?.roles?.map((value) => (
									<SelectItem key={value?.value} value={value?.value}>{value?.name}</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div> */}

					{/* assign to */}
					<div>
						<Label>Assign to</Label>
						<Select
							onValueChange={value => handleChange('assignedTo', value)}
							required
						>
							<SelectTrigger>
								<SelectValue placeholder="Assign to" />
							</SelectTrigger>
							<SelectContent>
								{assignEmpOprProject?.data?.length === 0 ? (
									<SelectGroup>
										<SelectLabel>First select role</SelectLabel>
									</SelectGroup>
								) : (
									assignEmpOprProject?.data?.map((value) => (
										<SelectItem
											key={value.id || value._id}
											value={value.id || value._id}
										>
											{value?.name}
										</SelectItem>
									))
								)}
							</SelectContent>
						</Select>
					</div>

					<div>
						<Label>Assign to (Secondary)</Label>
						<Popover>
							<PopoverTrigger asChild>
								<Button variant="outline" className="w-full justify-start">
									{formData.assignedToHelper?.length > 0
										? `Selected (${formData.assignedToHelper.length})`
										: 'Select Users'}
								</Button>
							</PopoverTrigger>
							<PopoverContent className="w-[300px] p-0">
								<Command>
									<CommandInput placeholder="Search users..." />
									<CommandList>
										<CommandGroup heading="Users">
											{assignEmpOprProject?.data?.map((user) => {
												const userId = user.id || user._id;
												const isPrimary = formData.assignedTo === userId; // check if selected as primary
												const isSelected = formData.assignedToHelper?.includes(userId);

												return (
													<CommandItem
														key={userId}
														disabled={isPrimary} // disable if selected in primary
														onSelect={() => {
															if (isPrimary) return; // skip if it's the primary assigned user
															const selected = formData.assignedToHelper || [];
															const updated = isSelected
																? selected.filter((id) => id !== userId)
																: [ ...selected, userId ];
															handleChange('assignedToHelper', updated);
														}}
													>
														{user.name}
														{isPrimary && (
															<span className="ml-auto text-gray-400 text-xs">(Primary)</span>
														)}
														{isSelected && !isPrimary && (
															<span className="ml-auto text-green-600">✓</span>
														)}
													</CommandItem>
												);
											})}
										</CommandGroup>
									</CommandList>
								</Command>
							</PopoverContent>
						</Popover>
					</div>

					{/* Activity Select with Search */}
					<div>
						<Label>Activity</Label>
						{/* Hidden input for HTML5 validation */}
						<input
							type="hidden"
							name="activityId"
							value={selectedActivity || ""}
							required
						/>
						<Popover open={open} onOpenChange={setOpen}>
							<PopoverTrigger asChild>
								<Button
									variant="outline"
									role="combobox"
									className="w-full justify-between"
								>
									{selectedActivity ? activity?.find((item) => item._id === selectedActivity)?.activityName || "Select activity" : "Select activity"}
								</Button>
							</PopoverTrigger>
							<PopoverContent className="w-[--radix-popover-trigger-width] p-0">
								<Command>
									<CommandInput placeholder="Search activity..." />
									<CommandList>
										<CommandEmpty>No activity found.</CommandEmpty>
										<CommandGroup heading="Project Activities">
											{activity?.map((item) => (
												<CommandItem
													key={item._id}
													value={item.activityName}
													onSelect={() => {
														handleChange("activityId", item._id);
														setSelectedActivity(item._id);
														setOpen(false);
													}}
												>
													{item.activityName}
													{selectedActivity === item._id && (
														<span className="ml-auto text-green-600">✓</span>
													)}
												</CommandItem>
											))}
										</CommandGroup>
									</CommandList>
								</Command>
							</PopoverContent>
						</Popover>
					</div>

					<div>
						<Label>Awareness Type</Label>
						<Select onValueChange={value => handleChange('awarenessType', value)} required>
							<SelectTrigger>
								<SelectValue placeholder="Select awareness type" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="individual">Individual</SelectItem>
								<SelectItem value="groupActivity">Group Activity</SelectItem>
							</SelectContent>
						</Select>
					</div>

					<div>
						<Label>Beneficiaries</Label>
						<Select onValueChange={value => handleChange('isBeneficiariesRequired', value)} required>
							<SelectTrigger>
								<SelectValue placeholder="Select Beneficiaries" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="true">Yes</SelectItem>
								<SelectItem value="false">No</SelectItem>
							</SelectContent>
						</Select>
					</div>

					{/* Start Date Picker */}
					<div className="grid grid-cols-2 gap-4">
						<div className="flex flex-col space-y-2">
							<Label>Start Date</Label>
							<Popover>
								<PopoverTrigger asChild>
									<Button
										variant="outline"
										className="w-full justify-start text-left font-normal"
									>
										<CalendarIcon className="mr-2 h-4 w-4" />
										{startDate ? format(startDate, 'PPP') : <span>Pick a date</span>}
									</Button>
								</PopoverTrigger>
								<PopoverContent className="w-auto p-0">
									<Calendar
										mode="single"
										captionLayout="dropdown"
										selected={startDate}
										onSelect={setStartDate}
										disabled={{ before: new Date() }}
										initialFocus
									/>
								</PopoverContent>
							</Popover>
						</div>

						<div>
							<Label>Select time</Label>
							<Input
								type="time"
								// placeholder="Enter zip code"
								value={startTime}
								onChange={e => setStartTime(e.target.value)}
								required
							/>
						</div>
					</div>

					{/* End Date Picker */}
					<div className="grid grid-cols-2 gap-4">
						<div className="flex flex-col space-y-2">
							<Label>End Date</Label>
							<Popover>
								<PopoverTrigger asChild>
									<Button
										variant="outline"
										className="w-full justify-start text-left font-normal"
									>
										<CalendarIcon className="mr-2 h-4 w-4" />
										{endDate ? format(endDate, 'PPP') : <span>Pick a date</span>}
									</Button>
								</PopoverTrigger>
								<PopoverContent className="w-auto p-0">
									<Calendar
										mode="single"
										captionLayout="dropdown"
										selected={endDate}
										onSelect={setEndDate}
										disabled={{ before: startDate }}
										initialFocus
										required
									/>
								</PopoverContent>
							</Popover>
						</div>

						<div>
							<Label>Select time</Label>
							<Input
								type="time"
								value={endTime}
								onChange={e => setEndTime(e.target.value)}
								required
							/>
						</div>
					</div>

					{/* Spoc Person Select with Search */}
					<div>
						<Label>Spoc person</Label>
						<div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
							{/* Hidden input for HTML5 validation */}
							<input
								type="hidden"
								name="spocUser"
								value={selectedSpocPerson || ""}
								required
							/>
							<Popover open={spocOpen} onOpenChange={setSpocOpen}>
								<PopoverTrigger asChild>
									<Button
										variant="outline"
										role="combobox"
										className="w-full justify-between"
									>
										{selectedSpocPerson ? spocPerson?.data?.results?.find((item) => item._id === selectedSpocPerson)?.name || "Select SPOC person" : "Select SPOC person"}
									</Button>
								</PopoverTrigger>
								<PopoverContent className="w-[--radix-popover-trigger-width] p-0">
									<Command>
										<CommandInput placeholder="Search SPOC person..." />
										<CommandList>
											<CommandEmpty>No SPOC person found.</CommandEmpty>
											<CommandGroup heading="SPOC Persons">
												{spocPerson?.data?.results?.map((item) => (
													<CommandItem
														key={item._id}
														value={item.name}
														onSelect={() => {
															handleChange("spocUser", item._id);
															setSelectedSpocPerson(item._id);
															setSpocOpen(false);
														}}
													>
														{item.name}
													</CommandItem>
												))}
											</CommandGroup>
										</CommandList>
									</Command>
								</PopoverContent>
							</Popover>

							{/* Add SPOC Button */}
							<Dialog open={addSpocDialogOpen} onOpenChange={setAddSpocDialogOpen}>
								<DialogTrigger asChild>
									<Button variant="outline" size="icon" className="shrink-0">
										<Plus className="h-4 w-4" />
									</Button>
								</DialogTrigger>
								<DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
									<DialogHeader>
										<DialogTitle>Add SPOC Person</DialogTitle>
									</DialogHeader>
									<div>
										<AddSpocPerson key={`spoc-add-${addSpocDialogOpen ? 'open' : 'closed'}`} onSuccess={handleSpocPersonAdded} />
									</div>
								</DialogContent>
							</Dialog>
						</div>
						{spocAddSuccess && (
							<p className="text-sm text-green-600 mt-1">{spocAddSuccess}</p>
						)}
					</div>

					<div>
						<Label>Zip Code</Label>
						<Input
							type="number"
							placeholder="Enter zip code"
							value={formData.zipCode}
							onChange={e => handleChange('zipCode', e.target.value)}
							required
						/>
					</div>

					<div>
						<Label>Work Type</Label>
						<Select onValueChange={value => handleChange('workType', value)} required>
							<SelectTrigger>
								<SelectValue placeholder="Select work type" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="office">Office</SelectItem>
								<SelectItem value="project">Project</SelectItem>
							</SelectContent>
						</Select>
					</div>

					{/* Address Fields */}
					<div>
						<Label>Address</Label>
						<Textarea
							placeholder="Enter address"
							value={formData.address}
							onChange={e => handleChange('address', e.target.value)}
							required
						/>
					</div>

					{/* Description */}
					<div className=''>
						<Label>Description</Label>
						<Textarea
							placeholder="Enter task description"
							value={formData.description}
							onChange={e => handleChange('description', e.target.value)}
							required
						/>
					</div>

					{/* Submit Button */}
					<div className="flex justify-center col-span-2 mt-6">
						<Button type="submit" className="px-6" disabled={isLoading}>
							{isLoading ? 'Assigning..' : 'Assign Task'}
						</Button>
					</div>
					<p className='col-span-2 font-semibold text-sm text-emerald-500 text-center'>{assignedSuccess}</p>

				</form>
			</div>
		</>
	);
}

