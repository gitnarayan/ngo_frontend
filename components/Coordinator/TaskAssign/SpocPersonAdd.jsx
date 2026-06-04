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

export default function SpocPersonAdd({ onSuccess }) {
	const dispatch = useDispatch();
	const { toast } = useToast();

	const [ formData, setFormData ] = useState({
		name: "",
		natureOfEngagement: "",
		mobile: "",
		address: ""
	})

	const handleChange = (e) => {
		setFormData({
			...formData,
			[ e.target.name ]: e.target.value,
		})
	}

	const handleSubmit = async (e) => {
		e.preventDefault()
		e.stopPropagation() // Prevent form submission from bubbling up

		try {
			const res = await dispatch(addSpocPerson(formData)).unwrap();
			console.log(res);
			toast({
				variant: "success",
				description: "Successfully added",
			});

			// Call the onSuccess callback to notify parent component
			if (onSuccess) {
				onSuccess();
			}

			// Reset form data
			setFormData({ name: "", natureOfEngagement: "", mobile: "", address: "" })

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

	return (
		<div className="w-full">
			<form onSubmit={handleSubmit} className="space-y-4 bg-gray-100 p-4 rounded">
				<div>
					<Label htmlFor="name">Name</Label>
					<Input id="name" name="name" value={formData.name} onChange={handleChange} required />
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
					<Button type="submit">Add Person</Button>
				</div>
			</form>
		</div>
	)
}
