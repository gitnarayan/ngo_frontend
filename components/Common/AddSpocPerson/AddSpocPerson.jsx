'use client'

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useDispatch, useSelector } from "react-redux"
import { addSpocPerson, getSpocPerson } from "@/store/features/Common-slice"
import { useToast } from "@/hooks/use-toast"
import { ToastAction } from "@/components/ui/toast"
import { RotateCcw } from "lucide-react"

export default function AddSpocPerson() {
	const dispatch = useDispatch();
	const { toast } = useToast();

	const [ formData, setFormData ] = useState({
		name: "",
		natureOfEngagement: "",
		mobile: "",
		address: ""
	})

	// const [ submittedData, setSubmittedData ] = useState([])
	const spocPerson = useSelector((state) => state.CommonSlice.spocPerson);
	console.log(spocPerson?.data)

	const handleChange = (e) => {
		setFormData({
			...formData,
			[ e.target.name ]: e.target.value,
		})
	}

	const handleSubmit = async (e) => {
		e.preventDefault()
		// if (formData.name && formData.natureOfEngagement && formData.mobile) {
		// 	setSubmittedData([ ...submittedData, formData ])
		// }
		try {
			const res = await dispatch(addSpocPerson(formData)).unwrap();
			console.log(res);
			toast({
				variant: "success",
				description: "Successfully added",
				action: (
					<ToastAction altText="Go Back" className="bg-white" onClick={handelRefresh}>
						Refresh
					</ToastAction>
				),
			});

		} catch (error) {
			console.log(error);
			console.log(error?.message);
			toast({
				variant: "destructive",
				title: "Submit failed!",
				description: error?.message
			});
		}
	}

	const handelRefresh = () => {
		dispatch(getSpocPerson({
			limit: 50
		}));
		setFormData({ name: "", natureOfEngagement: "", mobile: "", address: "" })
	}

	return (
		<div className="p-6 mx-auto">
			<form onSubmit={handleSubmit} className="space-y-4 bg-gray-100 p-4 rounded">
				<div>
					<Label htmlFor="name">Name</Label>
					<Input id="name" name="name" value={formData.name} onChange={handleChange} r equired />
				</div>
				<div>
					<Label htmlFor="natureOfEngagement">Nature of Engagement</Label>
					<Input id="natureOfEngagement" name="natureOfEngagement" value={formData.natureOfEngagement} onChange={handleChange} required />
				</div>
				<div>
					<Label htmlFor="mobile">Mobile</Label>
					<Input id="mobile" name="mobile" value={formData.mobile} onChange={handleChange} required />
				</div>
				<div>
					<Label htmlFor="address">Address</Label>
					<Input id="address" name="address" value={formData.address} onChange={handleChange} required />
				</div>
				<div className="flex justify-end">
					<Button type="submit">Add Entry</Button>
				</div>
			</form>

			<div className="bg-gray-100 p-4 rounded mt-14">
				<div className="flex justify-between">
					<h2 className=" first-line:text-xl font-semibold">Spoc Name List</h2>
					<Button variant='outline' className="flex gap-2 items-center" onClick={handelRefresh}>	<RotateCcw size={16} /> Refresh</Button>
				</div>
				<div className="overflow-x-auto mt-4">
					<table className="min-w-full border border-gray-200 text-sm">
						<thead className="bg-gray-100">
							<tr>
								<th className="border px-4 py-2 text-left">#</th>
								<th className="border px-4 py-2 text-left">Name</th>
								<th className="border px-4 py-2 text-left">Engagement</th>
								<th className="border px-4 py-2 text-left">Mobile</th>
								<th className="border px-4 py-2 text-left">Address</th>
							</tr>
						</thead>
						<tbody>
							{spocPerson?.data?.results?.map((value, index) => (
								<tr key={index} className="odd:bg-white even:bg-gray-50">
									<td className="border px-4 py-2">{index + 1}</td>
									<td className="border px-4 py-2">{value.name}</td>
									<td className="border px-4 py-2">{value.natureOfEngagement}</td>
									<td className="border px-4 py-2">{value.mobile}</td>
									<td className="border px-4 py-2">{value.address}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	)
}
