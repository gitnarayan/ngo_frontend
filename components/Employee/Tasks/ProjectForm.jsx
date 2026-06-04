"use client"

import { useEffect, useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import {
	Select,
	SelectTrigger,
	SelectValue,
	SelectContent,
	SelectItem,
} from "@/components/ui/select"
import { getBeneficiaryDta, projectFormSubmit, resetBeneficiaryData } from "@/store/employee/employeeTask-slice"
import { useDispatch, useSelector } from "react-redux"
import { useToast } from "@/hooks/use-toast";
import { Checkbox } from "@/components/ui/checkbox"

export default function ProjectForm({ taskId, setDialog }) {
	const dispatch = useDispatch();
	const { toast } = useToast();
	const [ isLoading, setIsLoading ] = useState(false);
	const [ beneficiaryList, setBeneficiaryList ] = useState([]);
	const [ selectedUser, setSelectedUser ] = useState([]);

	const [ selectedId, setSelectedId ] = useState(null)
	const [ checkedDocs, setCheckedDocs ] = useState({})
	const [ docList, setDocList ] = useState([])

	const [ formData, setFormData ] = useState({
		fullName: "",
		dob: "",
		gender: "",
		address: "",
		category: "",
		annualIncome: "",
		contact: "",
		identityNumber: "",
		schemeEnrolled: "",
		familyNumber: "",
	});

	const documentList = useSelector((state) => state.employeeTask.documentList)

	useEffect(() => {
		setDocList(documentList?.data?.data)
	}, [ documentList ])

	useEffect(() => {
		dispatch(resetBeneficiaryData());
	}, []);

	const beneficiaryData = useSelector((state) => state.employeeTask.beneficiaryData)
	console.log("beneficiaryData-", beneficiaryData);

	useEffect(() => {
		setBeneficiaryList(beneficiaryData?.data?.data?.results);
	}, [ beneficiaryData ])

	const selectedItem = docList?.find((item) => item.id === selectedId)
	const allCompulsorySelected = selectedItem?.compulsoryDocument.every((doc) => checkedDocs[ doc ]) ?? false;

	const handleChange = (key, value) => {
		setFormData({ ...formData, [ key ]: value });
		setBeneficiaryList([])
		if (key === 'contact' && value.length > 9 && value.length < 15) {
			setTimeout(async () => {
				const res = await dispatch(getBeneficiaryDta(value)).unwrap();
				// console.log(res);
			}, 500);
		}
	}
	const handleCheckboxChange = (doc, checked) => {
		setCheckedDocs((prev) => ({ ...prev, [ doc ]: checked }))
	}

	const handleSubmit = async (e) => {
		e.preventDefault()

		if (!allCompulsorySelected || !selectedItem) return

		const selectedCompulsory = selectedItem.compulsoryDocument.filter(doc => checkedDocs[ doc ])
		const selectedOptional = selectedItem.optionalDocument.filter(doc => checkedDocs[ doc ])

		const updatedFormData = {
			...formData,
			schemeEnrolled: {
				name: selectedItem.name,
				compulsoryDocument: selectedCompulsory,
				optionalDocument: selectedOptional
			}
		}
		console.log("Submitted data:", formData)
		console.log("updatedFormData :", updatedFormData)

		try {
			setIsLoading(true)
			const res = await dispatch(projectFormSubmit({ taskId, updatedFormData })).unwrap();
			console.log(res);

			// const res = await dispatch(submitActivity({ taskId, formData })).unwrap();
			// console.log(res);
			if (res?.status === 201) {
				toast({ variant: "success", title: "Submitted successfully", description: res?.message });
				setDialog(null)
				setFormData({
					fullName: "",
					dob: "",
					gender: "",
					address: "",
					category: "",
					annualIncome: "",
					contact: "",
					identityNumber: "",
					schemeEnrolled: "",
					familyNumber: "",
				})
			}
		} catch (error) {
			console.log(error);
			toast({ variant: "destructive", title: "Submit failed!", description: error?.message });
		} finally {
			setIsLoading(false)
		}

	}

	const handleSelectChange = (selectedId) => {
		const select = beneficiaryList.find(user => user._id === selectedId);
		setSelectedUser(select);
		setFormData({
			contact: formData?.contact || "",
			fullName: select?.fullName || "",
			dob: select?.dob.split("T")[ 0 ] || "",
			gender: select?.gender || "",
			annualIncome: select?.annualIncome || "",
			address: select?.address || "",
			category: select?.category || "",
			identityNumber: select?.identityNumber || "",
			schemeEnrolled: select?.schemeEnrolled || "",
			familyNumber: select?.familyNumber || "",
		})
	};

	// console.log("docList-", docList);
	// console.log("selectedUser-", selectedUser);

	return (
		<Card className="border-0 pt-2">
			<CardContent>
				<form onSubmit={handleSubmit} className="space-y-4">

					<div>
						<Label>Contact No</Label>
						<Input
							type="tel"
							value={formData.contact}
							onChange={(e) => handleChange("contact", e.target.value)}
							required
						/>
					</div>

					{beneficiaryList?.length > 0 &&
						<div>
							<Label className="text-green-600">Register user through this no.</Label>
							<Select onValueChange={handleSelectChange}>
								<SelectTrigger>
									<SelectValue placeholder="Select users" />
								</SelectTrigger>
								<SelectContent >
									{beneficiaryList?.map((user) => (
										<SelectItem key={user._id} value={user._id}>
											{user.fullName}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</div>
					}

					<div>
						<Label>Full Name</Label>
						<Input
							value={formData.fullName}
							onChange={(e) => handleChange("fullName", e.target.value)}
							required
						/>
					</div>

					<div>
						<Label>Date of Birth</Label>
						<Input
							type="date"
							value={formData.dob}
							onChange={(e) => handleChange("dob", e.target.value)}
							required
						/>
					</div>

					<div>
						<Label>Gender</Label>
						<Select
							value={formData.gender}
							onValueChange={(val) => handleChange("gender", val)}
							required
						>
							<SelectTrigger>
								<SelectValue placeholder="Select gender" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="male">Male</SelectItem>
								<SelectItem value="female">Female</SelectItem>
								<SelectItem value="other">Other</SelectItem>
							</SelectContent>
						</Select>
					</div>

					<div>
						<Label>Address</Label>
						<Textarea
							value={formData.address}
							onChange={(e) => handleChange("address", e.target.value)}
							required
						/>
					</div>

					<div>
						<Label>Category</Label>
						<Select
							value={formData.category}
							onValueChange={(val) => handleChange("category", val)}
							required
						>
							<SelectTrigger>
								<SelectValue placeholder="Select category" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="general">General</SelectItem>
								<SelectItem value="obc">OBC</SelectItem>
								<SelectItem value="sc">SC</SelectItem>
								<SelectItem value="st">ST</SelectItem>
							</SelectContent>
						</Select>
					</div>

					<div>
						<Label>Annual Income</Label>
						<Input
							type='number'
							value={formData.annualIncome}
							onChange={(e) => handleChange("annualIncome", e.target.value)}
							required
						/>
					</div>

					<div>
						<Label>Identity Number</Label>
						<Input
							value={formData.identityNumber}
							onChange={(e) => handleChange("identityNumber", e.target.value)}
							required
						/>
					</div>

					{/* <div>
						<Label>Scheme Enrolled</Label>
						<Input
							value={formData.schemeEnrolled}
							onChange={(e) => handleChange("schemeEnrolled", e.target.value)}
							required
						/>
					</div> */}

					<div>
						<Label>Family Number</Label>
						<Input
							type="number"
							value={formData.familyNumber}
							onChange={(e) => handleChange("familyNumber", +e.target.value)}
							required
						/>
					</div>


					<div>
						<Label >Scheme Enrolled</Label>
						<Select onValueChange={(val) => {
							setSelectedId(val)
							setCheckedDocs({})
						}}>
							<SelectTrigger>
								<SelectValue placeholder="Select a document" />
							</SelectTrigger>
							<SelectContent>
								{docList?.map((item) => (
									<SelectItem key={item.id} value={item.id}>
										{item.name}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>

					{selectedItem && (
						<div className="space-y-4">
							<div>
								<Label className="text-md mb-2 block">Compulsory Documents</Label>
								{selectedItem.compulsoryDocument.map((doc) => (
									<div key={doc} className="flex items-center gap-2 mb-1">
										<Checkbox
											id={doc}
											checked={checkedDocs[ doc ] || false}
											onCheckedChange={(checked) =>
												handleCheckboxChange(doc, Boolean(checked))
											}
										/>
										<Label htmlFor={doc}>{doc}</Label>
									</div>
								))}
							</div>

							<div>
								<Label className="text-md mb-2 block">Optional Documents</Label>
								{selectedItem.optionalDocument.map((doc) => (
									<div key={doc} className="flex items-center gap-2 mb-1">
										<Checkbox
											id={doc}
											checked={checkedDocs[ doc ] || false}
											onCheckedChange={(checked) =>
												handleCheckboxChange(doc, Boolean(checked))
											}
										/>
										<Label htmlFor={doc}>{doc}</Label>
									</div>
								))}
							</div>
						</div>
					)}

					<Button type="submit" className="w-full mt-4" disabled={isLoading}>
						{isLoading ? 'Submitting...' : 'Submit'}
					</Button>
				</form>
			</CardContent>
		</Card>
	)
}
