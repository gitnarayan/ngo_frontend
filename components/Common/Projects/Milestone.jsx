"use client";

import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, ArrowLeft, Minus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useRouter, useSearchParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { addInstallment, addMilestone, deleteMilestone, getActivity, getInstallment, updateMilestone } from "@/store/features/milestone-slice";
import MilestoneInfo from './MilestoneInfo';
import { useToast } from "@/hooks/use-toast";
import { Textarea } from "@/components/ui/textarea";
import { AddActivity } from "./AddActivity"

const Milestone = () => {
	const route = useRouter();
	const params = useSearchParams();
	const dispatch = useDispatch();
	const { toast } = useToast();
	const percentInputRefs = useRef([]);
	const [ installments, setInstallments ] = useState([]);
	const [ installmentData, setInstallmentData ] = useState([]);
	const [ projectInfo, setProjectInfo ] = useState();
	const [ totalInstallments, setTotalInstallments ] = useState();
	const [ totalAmount, setTotalAmount ] = useState();
	const [ isLoading, setIsLoading ] = useState(false);
	const [ deleteTarget, setDeleteTarget ] = useState('');
	const [ showConfirmDialog, setShowConfirmDialog ] = useState(false);
	const [ milestonesPopup, setMilestonesPopup ] = useState(false);
	const [ milestonesId, setMilestonesId ] = useState('');
	const [ editingPercentIndex, setEditingPercentIndex ] = useState(null);
	const [ editDialog, setEditDialog ] = useState({ open: false, installmentId: '' });
	const [ showRowDeleteConfirmDialog, setShowRowDeleteConfirmDialog ] = useState(false);
	const [ isDeleting, setIsDeleting ] = useState(false);
	const [ isEditable, setIsEditable ] = useState(true);

	const id = params.get("id")
	const installment = useSelector((state) => state.milestone.installment)

	useEffect(() => {
		dispatch(getActivity())
	}, [ dispatch ]);

	useEffect(() => {
		setTotalInstallments();
		dispatch(getInstallment(id));
	}, [ id ]);

	useEffect(() => {
		const budget = installment?.data?.project?.budget?.budgetData?.finalTotal
		const projectInfo = installment?.data?.project?.basicInfo
		setProjectInfo({ basicInfo: projectInfo, budget: budget, totalInstallments: totalInstallments, data: null })
		setInstallmentData(installment?.data?.project?.installments)

		setTotalAmount(budget)
	}, [ installment ]);

	// console.log("installment=", installment)

	useEffect(() => {
		// console.log("installmentData-", installmentData);
		if (installmentData?.length > 0) {
			const mapped = installmentData?.map((item, i) => ({
				id: item?.installmentNo || i + 1,
				percent: item?.percent,
				amount: item?.amount,
				numberOfBeneficiaries: item?.numberOfBeneficiaries || '',
				durationDate: item?.durationDate ? item?.durationDate.slice(0, 10) : "",
				milestones: item?.keyMilestone || [],
				installmentId: item?._id
			}));
			setTotalInstallments(installmentData?.length);
			setInstallments(mapped);
		}
	}, [ installmentData ])

	// console.log("installments-", installments);

	useEffect(() => {
		if ((!installmentData || installmentData.length === 0) && totalInstallments > 0) {
			const percent = 100 / totalInstallments;
			const amount = totalAmount / totalInstallments;
			const data = Array.from({ length: totalInstallments }, (_, i) => ({
				id: i + 1,
				percent,
				amount,
				numberOfBeneficiaries: '',
				durationDate: "",
				milestones: [],
			}));
			setInstallments(data);
		}
	}, [ totalInstallments, totalAmount, installmentData ]);

	const updateField = (index, field, value) => {
		// console.log("handel change installments-", installments);
		setInstallments((prev) => {
			const newData = [ ...prev ];
			const row = { ...newData[ index ] };
			row[ field ] = field === "durationDate" ? value : Number(value);
			const numericValue = Number(value);

			if (field === "percent") {
				if (numericValue < 0 || numericValue > 100) return newData;
				row.percent = parseFloat(numericValue.toFixed(3));
				row.amount = parseFloat(((totalAmount * row.percent) / 100).toFixed(3));
			} else if (field === "amount") {
				row.amount = parseFloat(numericValue.toFixed(3));
				row.percent = parseFloat(((row.amount / totalAmount) * 100).toFixed(3));
			}
			newData[ index ] = row;
			return newData;
		});
	};


	const deleteMilestoneData = (id) => {
		setDeleteTarget(id);
		setShowConfirmDialog(true);
	};

	const confirmDelete = async () => {
		try {
			setIsDeleting(true)
			const res = await dispatch(deleteMilestone(deleteTarget)).unwrap();
			dispatch(getInstallment(id));
			console.log(res);
			setShowConfirmDialog(false);
			setIsDeleting(false)
		} catch (error) {
			setIsDeleting(false)
			console.log(error);
		}
	};

	const totalPercent = installments.reduce((sum, row) => sum + row.percent, 0);
	const totalActualAmount = installments.reduce((sum, row) => sum + row.amount, 0);
	const totalBeneficiaries = installments.reduce((sum, row) => sum + Number(row.numberOfBeneficiaries), 0);

	const handleSave = async () => {
		// console.log("installments-", installments);
		const result = installments?.map(({ percent, amount, numberOfBeneficiaries, durationDate, milestones }) => ({
			percent,
			amount,
			numberOfBeneficiaries,
			durationDate,
			keyMilestone: milestones.map(m => m.id),
		}));
		const cleanedItem = cleanJson(result)
		// console.log("Save Installments:", result);
		// console.log("Save cleanedItem:", cleanedItem);
		try {
			setIsLoading(true);
			const data = { id: id, installments: cleanedItem }
			const res = await dispatch(addInstallment(data)).unwrap()
			if (res) {
				console.log(res);
				setIsLoading(false);
				setIsEditable(false); // Disable editing after successful save
				toast({
					variant: "success",
					description: 'Add Successfully',
				});
			}
		} catch (error) {
			setIsLoading(false)
			console.log(error);
			toast({
				variant: "destructive",
				title: 'Failed, Try Again!',
				description: error?.message,
			});
		}
	};

	// const cleanJson = (installments) => {
	// 	// console.log(installments);
	// 	const cleanedInstallments = installments.map(item => {
	// 		const cleanedItem = {};
	// 		for (const key in item) {
	// 			const value = item[ key ];
	// 			if (value !== "" && value !== null && value !== undefined && value !== 0) {
	// 				cleanedItem[ key ] = value;
	// 			}
	// 		}
	// 		return cleanedItem;	
	// 	});
	// 	return cleanedInstallments;
	// }

	const cleanJson = (installments) => {
		const cleanedInstallments = installments?.map(item => {
			const cleanedItem = {};
			for (const key in item) {
				const value = item[ key ];
				if (value !== "" && value !== null && value !== undefined && value !== 0) {
					cleanedItem[ key ] = value;
				}
			}
			return cleanedItem;
		}).filter(cleanedItem => Object.keys(cleanedItem).length > 0);
		return cleanedInstallments;
	};


	useEffect(() => {
		const handleClickOutside = (e) => {
			if (!percentInputRefs.current.some((ref) => ref?.contains(e.target))) {
				setEditingPercentIndex(null);
			}
		};
		document.addEventListener("click", handleClickOutside);
		return () => document.removeEventListener("click", handleClickOutside);
	}, []);


	const addRow = () => {
		setInstallments((prev) => [
			...prev,
			{
				id: prev.length + 1,
				percent: 0,
				amount: 0,
				numberOfBeneficiaries: 0,
				durationDate: "",
				milestones: [],
			},
		]);
	};

	const handleRemoveClick = () => {
		setShowRowDeleteConfirmDialog(true);
	};


	const confirmRemoveLastRow = () => {
		setInstallments((prev) => (prev.length > 0 ? prev.slice(0, -1) : prev));
		setShowRowDeleteConfirmDialog(false);
	};

	console.log(installments);

	const handleEditClick = () => {
		setIsEditable(true);
	};

	return (
		<>
			<div className="px-4 pb-8">
				<Button variant='outline' className="mb-2" onClick={() => route.back()}><ArrowLeft /></Button>
				<MilestoneInfo data={projectInfo} installment={setTotalInstallments} total={totalInstallments} />
			</div>
			<div className="p-4">
				<table className="table-auto w-full border">
					<thead>
						<tr className="bg-gray-200">
							<th className="border border-gray-300 px-2 w-20">Installment No</th>
							<th className="border border-gray-300 px-2 w-32">Percent</th>
							<th className="border border-gray-300 px-2 w-44">Amount</th>
							<th className="border border-gray-300 px-2 w-20">Number of Beneficiaries</th>
							<th className="border border-gray-300 px-2 w-40">Date</th>
							<th className="border border-gray-300 px-2">Key Milestone</th>
						</tr>
					</thead>
					<tbody>
						{installment?.isLoading == false && installments?.length === 0
							? <tr><td colSpan="6" className="bg-slate-50 text-center text-lg p-4 text-red-500 font-semibold">No data</td></tr>
							: installments?.map((row, index) => (
								<tr key={index} className="border-t text-center bg-white">
									<td className="border text-sm text-gray-600">{row.id}</td>
									{/* <td className="border text-sm text-gray-600">{row?.percent?.toFixed(2)}%</td> */}
									<td className="text-sm text-gray-600" onClick={() => isEditable && setEditingPercentIndex(index)}
										ref={(el) => (percentInputRefs.current[ index ] = el)}>
										{editingPercentIndex === index ? (
											<Input
												autoFocus
												type="number"
												value={row.percent === 0 || isNaN(row.percent) ? "" : parseFloat(row.percent.toFixed(3))}
												onChange={(e) => updateField(index, "percent", e.target.value)}
												className="text-center border-0 focus:border"
												onClick={(e) => e.stopPropagation()}
												disabled={!isEditable}
											/>
										) : (
											`${row.percent.toFixed(2)}%`
										)}
									</td>
									<td className="border">
										<Input
											type="number"
											value={row.amount === 0 || isNaN(row.amount) ? "" : parseFloat(row.amount.toFixed(2))}
											onChange={(e) => updateField(index, "amount", e.target.value)}
											className="text-center border-0 focus:border"
											disabled={!isEditable}
										/>
									</td>
									<td className="border">
										<Input
											type="number"
											value={row.numberOfBeneficiaries === 0 || isNaN(row.numberOfBeneficiaries) ? "" : row.numberOfBeneficiaries}
											onChange={(e) => updateField(index, "numberOfBeneficiaries", e.target.value)}
											className="text-center border-0 focus:border"
											disabled={!isEditable}
										/>
									</td>
									<td className="border">
										<Input
											type="date"
											value={row.durationDate}
											onChange={(e) => updateField(index, "durationDate", e.target.value)}
											className="text-center border-0 focus:border"
											disabled={!isEditable}
										/>
									</td>
									<td className="border text-left">
										<ul className="text-sm list-disc px-2">
											{row?.milestones?.map((m, i) => (
												<li key={i} className="flex justify-between items-center hover:bg-muted px-1">
													<span className="text-gray-700">
														{/* {m?.projectActivityId?.activityName} */}
														<span>{m.numberOfCamps && m.numberOfCamps}</span>
														<span className="truncate" title={m.description}>&nbsp;-&nbsp;{m.description}</span>
													</span>
													<span className="flex gap-1 ml-2">
														<Button
															variant="ghost"
															size="icon"
															className="h-4 w-4 hover:text-blue-500"
															onClick={() => setEditDialog({ open: true, installmentId: row?.installmentId, data: m })}
														>
															<Pencil size={12} className="" />
														</Button>
														<Button
															variant="ghost"
															size="icon"
															className="h-4 w-4 hover:text-red-500"
															onClick={() => deleteMilestoneData(m?.id)}
														>
															<Trash2 size={12} className="" />
														</Button>
													</span>
												</li>
											))}
										</ul>
										{row?.installmentId &&
											<div className="flex justify-end pr-2" >
												<p className="p-1 border rounded-md hover:bg-secondary" onClick={() => { setMilestonesPopup(true); setMilestonesId(row?.installmentId) }}>
													<Plus size={16} />
												</p>
											</div>}

									</td>
								</tr>
							))}
						<tr className="font-semibold border-t bg-gray-100 text-center ">
							<td className="border py-2">Total: {installments?.length}</td>
							<td className={`border ${totalPercent > 100 && 'text-red-600'}`}>{totalPercent.toFixed(2)}%</td>
							<td className={`border py-1`}>
								{totalInstallments === undefined ? <p>{totalAmount}</p>
									: totalActualAmount !== totalAmount
										? <p className="text-sm flex flex-col">
											<span className={`${totalActualAmount !== totalAmount && "text-red-500"} font-medium`}>
												<span className="text-blue-500">New : </span> {totalActualAmount.toFixed(2)}</span>
											<span className={`text-muted-foreground font-medium`}><span className="text-emerald-500">Main : </span>{totalAmount}</span>
										</p>
										: totalAmount
								}
							</td>
							<td className="border">{totalBeneficiaries || '-'}</td>
							<td className="border" colSpan={2}></td>
						</tr>
					</tbody>
				</table>
				<div className="flex justify-between mt-6">
					<div className="flex gap-3">
						<Button onClick={addRow} variant="outline" size="sm" disabled={!isEditable}>
							<Plus size={16} className="mr-1" /> Add Row
						</Button>
						<Button onClick={handleRemoveClick} variant="outline" size="sm" disabled={!isEditable}>
							<Minus size={16} className="mr-1" /> Remove Last Row
						</Button>
					</div>
					<div className="flex gap-3">
						{/* <Button onClick={() => setRefresh((pre) => !pre)} variant="outline">
							<RefreshCcw size={16} className="mr-1" /> Refresh
						</Button> */}
						{isEditable ? (
							<Button onClick={handleSave} disabled={isLoading}>{isLoading ? "Saving.." : "Save"}</Button>
						) : (
							<Button onClick={handleEditClick}>Edit</Button>
						)}
					</div>
				</div>

				<Dialog open={milestonesPopup} onOpenChange={setMilestonesPopup}>
					<DialogContent>
						<DialogHeader>
							<DialogTitle>Edit Milestones</DialogTitle>
						</DialogHeader>
						<MilestoneForm
							installmentId={milestonesId}
							popup={setMilestonesPopup}
							removeId={setMilestonesId}
						/>
					</DialogContent>
				</Dialog>
				{/* Delete Confirmation Dialog */}
				<Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
					<DialogContent>
						<DialogHeader>
							<DialogTitle>Confirm Delete</DialogTitle>
						</DialogHeader>
						<p>Are you sure you want to delete this milestone?</p>
						<DialogFooter>
							<Button variant="outline" onClick={() => setShowConfirmDialog(false)}>
								Cancel
							</Button>
							<Button variant="destructive" onClick={confirmDelete} disabled={isDeleting}>
								{isDeleting ? 'Deleting...' : 'Delete'}
							</Button>
						</DialogFooter>
					</DialogContent>
				</Dialog>
				{/* remove row Confirmation Dialog */}
				<Dialog open={showRowDeleteConfirmDialog} onOpenChange={setShowRowDeleteConfirmDialog}>
					<DialogContent>
						<DialogHeader>
							<DialogTitle>Confirm Row Removal</DialogTitle>
						</DialogHeader>
						<p className="text-gray-600">Are you sure you want to remove the last row?</p>
						<div className="text-sm text-red-500 font-light mb-4">
							<p>Note : <span>{"Once You remove and save then you can't recover data"}</span></p>
						</div>
						<DialogFooter>
							<Button variant="outline" onClick={() => setShowRowDeleteConfirmDialog(false)}>
								Cancel
							</Button>
							<Button variant="destructive" onClick={confirmRemoveLastRow}>
								Yes, Remove
							</Button>
						</DialogFooter>
					</DialogContent>
				</Dialog>

				{/* Edit Milestone Dialog */}
				<Dialog open={editDialog.open} onOpenChange={(open) => !open && setEditDialog({ open: false, installmentId: '', data: null })}>
					<DialogContent>
						<DialogHeader>
							<DialogTitle>Edit Milestone</DialogTitle>
						</DialogHeader>
						{editDialog.i !== null && editDialog.mIndex !== null && (
							<MilestoneForm
								installmentId={editDialog?.installmentId}
								popup={setEditDialog}
								editData={editDialog.data}
							/>
						)}
					</DialogContent>
				</Dialog>
			</div >
		</>
	);
};

// eslint-disable-next-line react/prop-types
const MilestoneForm = ({ installmentId, popup, removeId, editData = null, onDelete }) => {
	const params = useSearchParams();
	const dispatch = useDispatch();
	const { toast } = useToast();
	const [ activity, setActivity ] = useState(editData?.activity);
	const [ numberOfCamps, setNumberOfCamps ] = useState(editData?.numberOfCamps);
	const [ description, setDescription ] = useState(editData?.description);
	const [ error, setError ] = useState('');
	const [ selectedActivity, setSelectedActivity ] = useState(editData?.projectActivityId?._id);
	const [ loading, setLoading ] = useState(false);

	const id = params.get("id")

	const manageMilestone = () => {
		if (editData !== null) {
			handleUpdateMilestone();
		} else {
			handleAddMilestone();
		}
	}
	// console.log(editData);

	const handleAddMilestone = async () => {
		console.log(selectedActivity);
		// if (selectedActivity == undefined) {
		// 	setError('Please add activity details')
		// 	return;
		// }

		const newMilestone = {
			projectActivityId: selectedActivity,
			projectId: id,
			installmentId,
			...(numberOfCamps !== "" && { numberOfCamps }),
			description: description
		};

		try {
			setLoading(true)
			console.log(newMilestone);
			const res = await dispatch(addMilestone(newMilestone)).unwrap();
			const res2 = await dispatch(getInstallment(id)).unwrap();
			console.log(res);
			if (res2?.project || res?.activity) {
				setLoading(false)
				popup(false)
				removeId('')
				setActivity("");
				setNumberOfCamps("");
				setDescription("");
			}
		} catch (error) {
			console.log(error);
			setLoading(false)
			toast({
				variant: "destructive",
				description: error?.message,
			});
		}
	};
	const handleUpdateMilestone = async () => {
		if (selectedActivity == undefined) {
			setError('Please add activity details')
			return;
		}
		const updateMilestoneData = {
			projectActivityId: selectedActivity,
			projectId: id,
			installmentId: installmentId,
			numberOfCamps: numberOfCamps,
			description: description

		}
		const submitData = { id: editData?.id, data: updateMilestoneData }

		try {
			setLoading(true)
			// console.log(updateMilestoneData);
			const res = await dispatch(updateMilestone(submitData)).unwrap();
			// const res2 = await dispatch(getInstallment(id)).unwrap();
			if (res?.activity) {
				setLoading(false)
				popup({ open: false, installmentId: '', data: null });
				setActivity("");
				setNumberOfCamps("");
			}
		} catch (error) {
			console.log(error);
			setLoading(false)
			toast({
				variant: "destructive",
				description: error?.message,
			});
		}
	}

	return (
		<div className="space-y-4">
			<div>
				{/* <Textarea
					placeholder="Activity"
					value={activity}
					onChange={(e) => { setActivity(e.target.value); setError('') }}
				/> */}
				<div className="mb-2">
					<label htmlFor="">Select activity</label>
					<AddActivity addActivity={setSelectedActivity} />
				</div>
				<div className="mt-4">
					<label >Number of Activity</label>
					<Input
						type="number"
						placeholder="Number of Camps"
						value={numberOfCamps}
						onChange={(e) => setNumberOfCamps(e.target.value)}
						className=""
					/>
				</div>
				<div className="mt-4">
					<label >Description</label>
					<Textarea
						type="text"
						placeholder="add description"
						value={description}
						onChange={(e) => setDescription(e.target.value)}
						className=""
					/>
				</div>
				<p className="text-sm h-5 py-1 text-red-500">{error}</p>
				<Button onClick={manageMilestone} className="mt-2 float-right" disabled={loading}>
					{editData !== null ? loading ? "Updating.." : "Update" : loading ? "Adding.." : "Add"}
				</Button>
			</div>
		</div>
	);
};

export default Milestone;
