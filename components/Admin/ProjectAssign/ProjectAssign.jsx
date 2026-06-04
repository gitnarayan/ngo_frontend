'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useDispatch, useSelector } from 'react-redux';
import { getUsers } from '@/store/features/users-slice';
import { assignProject, getAssignedUser } from '@/store/features/project-slice';
import { useToast } from '@/hooks/use-toast';
import { getInstallment } from '@/store/features/milestone-slice';
import { ArrowLeft } from 'lucide-react';
import MilestoneInfo from '@/components/Common/Projects/MilestoneInfo'
import { useRouter } from 'next/navigation';
import { MultiSelect } from 'react-multi-select-component';

function ProjectAssign({ id }) {
	const route = useRouter();
	const dispatch = useDispatch()
	const { toast } = useToast();
	const [ projectInfo, setProjectInfo ] = useState();

	const [ memberId, setMemberId ] = useState('');
	const [ memberName, setMemberName ] = useState('');
	const [ empOptions1, setEmpOptions1 ] = useState([]);
	const [ isLoading1, setIsLoading1 ] = useState(false);

	const [ empLoading, setEmpLoading ] = useState(false);
	const [ empOptions, setEmpOptions ] = useState([]);
	const [ selectedEmp, setSelectedEmp ] = useState([]);
	const [ empMemberName, setEmpMemberName ] = useState('');
	const [ empMemberId, setEmpMemberId ] = useState('');

	const projectAssign = useSelector((state) => state.projectSlice.projectAssign)
	const installment = useSelector((state) => state.milestone.installment)

	useEffect(() => {
		dispatch(getInstallment(id));
	}, [ dispatch, id ]);

	useEffect(() => {
		const budget = installment?.data?.project?.budget?.budgetData?.finalTotal
		const projectInfo = installment?.data?.project?.basicInfo
		setProjectInfo({ basicInfo: projectInfo, budget: budget })
	}, [ installment ])

	const members = [
		{ name: 'Project Manager', value: 'projectManager', },
		{ name: 'Coordinator', value: 'coordinator' }
	];

	const empCod = [
		{ name: 'Employee', value: 'employee', },
		{ name: 'Operator', value: 'operator' }
	];


	const handleMemberChange = async (value) => {
		setMemberId(value);
		setMemberName(value);
		try {
			setIsLoading1(true);
			const res = await dispatch(getUsers({ role: value })).unwrap();
			if (res?.results) {
				setEmpOptions1(
					res.results.map((user) => ({
						label: user.name,
						value: user._id,
					}))
				);
			}
		} catch (err) {
			console.log(err);
		} finally {
			setIsLoading1(false);
		}
	};

	const handleEmpMember = async (value) => {
		setEmpMemberId(value);
		setEmpMemberName(value);
		try {
			setEmpLoading(true);
			const res = await dispatch(getAssignedUser({ role: value })).unwrap();
			console.log(res);
			if (res?.results) {
				setEmpOptions(
					res.results.map((user) => ({
						label: user.name,
						value: user.id,
					}))
				);
			}
		} catch (err) {
			console.log(err);
		} finally {
			setEmpLoading(false);
		}
	};

	const handleSubmitManagerCoordinator = async (e) => {
		e.preventDefault();
		let url = '';
		let keyName = '';

		if (memberName === 'projectManager') {
			url = 'assign-to-manager';
			keyName = 'managerId';
		} else if (memberName === 'coordinator') {
			url = 'assign-to-coordinator';
			keyName = 'coordinatorId';
		} else {
			return;
		}

		const payload = { [ keyName ]: memberId };
		const data = { url: `${url}/${id}`, id: payload };

		try {
			const res = await dispatch(assignProject(data)).unwrap();
			toast({
				variant: "success",
				description: 'Assign successfully',
			});
		} catch (error) {
			console.log(error);
			toast({
				variant: "destructive",
				description: error?.message,
			});
		}
	};

	const handleSubmitEmployeeOperator = async (e) => {
		e.preventDefault();
		let url = 'assign-to-employee-operator';
		let keyName = 'assignedEmployees';

		if (!empMemberName) return;

		const payload = { [ keyName ]: selectedEmp.map((emp) => emp.value) };
		const data = { url: `${url}/${id}`, id: payload };

		try {
			const res = await dispatch(assignProject(data)).unwrap();
			toast({
				variant: "success",
				description: 'Assign successfully',
			});
		} catch (error) {
			console.log(error);
			toast({
				variant: "destructive",
				description: error?.message,
			});
		}
	};

	return (
		<>
			<div className="px-4 pb-6">
				<Button variant='outline' className="mb-2" onClick={() => route.back()}><ArrowLeft /></Button>
				<MilestoneInfo data={projectInfo} addInstallment={false} />
			</div>

			<div className="mx-auto px-4">
				<Card>
					<CardContent className="p-6 grid grid-cols-2 gap-4">
						{/* Assign Project Manager/Coordinator */}
						<div className='border-r pr-4'>
							<h2 className="text-2xl font-bold">Assign Project</h2>
							<form onSubmit={handleSubmitManagerCoordinator} className="space-y-4">

								{/* Member Select */}
								<div>
									<Label htmlFor="member">Team Member</Label>
									<Select onValueChange={handleMemberChange}>
										<SelectTrigger id="member">
											<SelectValue placeholder="Select member" />
										</SelectTrigger>
										<SelectContent >
											{members.map((member, idx) => (
												<SelectItem key={idx} value={member.value}>{member.name}</SelectItem>
											))}
										</SelectContent>
									</Select>
								</div>

								<div>
									<Label htmlFor="member">Assign to</Label>
									<Select onValueChange={(value) => setMemberId(value)}>
										<SelectTrigger id="member">
											<SelectValue placeholder="Select member" />
										</SelectTrigger>
										<SelectContent>
											<SelectGroup>
												{isLoading1 ? <SelectLabel>Loading...</SelectLabel>
													: empOptions1?.map((name, idx) => (
														<SelectItem key={idx} value={name?.value}>{name?.label}</SelectItem>
													))}
											</SelectGroup>
										</SelectContent>
									</Select>
								</div>

								{/* Submit Button */}
								<Button type="submit" className="w-full">
									{/* {isLoading1 ? 'Assigning..' : 'Assign Project'} */}
									Assign Project
								</Button>
							</form>
						</div>

						{/* Assign Employee & Operator */}
						<div>
							<h2 className="text-2xl font-bold">Assign Employee & operator</h2>
							<form onSubmit={handleSubmitEmployeeOperator} className="space-y-4">

								{/* Member Select */}
								<div>
									<Label htmlFor="empMember">Select</Label>
									<Select onValueChange={handleEmpMember}>
										<SelectTrigger id="empMember">
											<SelectValue placeholder="Select member" />
										</SelectTrigger>
										<SelectContent >
											{empCod.map((member, idx) => (
												<SelectItem key={idx} value={member.value}>{member.name}</SelectItem>
											))}
										</SelectContent>
									</Select>
								</div>

								<div>
									<Label htmlFor="empAssign">Assign to</Label>
									<SelectGroup>
										{empLoading ? (
											<SelectLabel>Loading...</SelectLabel>
										) : (
											<MultiSelect
												options={empOptions}
												value={selectedEmp}
												onChange={setSelectedEmp}
												label="Select Employees/Operators"
												hasSelectAll={false}
											/>
										)}
									</SelectGroup>
								</div>

								{/* Submit Button */}
								<Button type="submit" className="w-full" disabled={projectAssign?.isLoading}>
									{/* {projectAssign?.isLoading ? 'Assigning..' : 'Assign Employee/Operator'} */}
									Assign Employee/Operator
								</Button>
							</form>
						</div>
					</CardContent>
				</Card>
			</div>
		</>
	)
}

export default ProjectAssign