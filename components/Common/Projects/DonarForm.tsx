"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useRouter } from "next/navigation";
import { Donar } from "@/types/project";
import { addDonar } from "@/store/features/project-slice";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store/store";

interface DonarFormProps {
	projectId: string;
}

export default function DonarForm({ projectId }: DonarFormProps) {
	const dispatch = useDispatch<AppDispatch>();
	const router = useRouter();
	const [error, setError] = useState("");
	const [isLoading, setIsLoading] = useState(false);

	// 🔥 FIX: everything string (NO number, NO null)
	const [form, setForm] = useState<Donar>({
		projectId: projectId,
		spocPerson: "",
		spocPersonMobile:"",
		spocPersonEmail: "",
		spocPersonDesignation: "",
		donorType: "",
		fundType: "",
		donorTypeName: "",
		fundTypeName: "",
	});

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;
		setForm((prev) => ({ ...prev, [name]: value }));
		setError("");
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		const optionalFields = ["donorTypeName", "fundTypeName"];

		const isValid = Object.entries(form).every(([key, value]) => {
			if (optionalFields.includes(key)) return true;
			return typeof value === "string" ? value.trim() !== "" : true;
		});

		if (!isValid) {
			setError("Please fill in all fields");
			return;
		}

		const formData = {
			...form,
			// safety cleanup
			donorTypeName: form.donorTypeName?.trim() || undefined,
			fundTypeName: form.fundTypeName?.trim() || undefined,
		};

		try {
			setIsLoading(true);

			const response = await dispatch(addDonar(formData)).unwrap();

			if (response) {
				setIsLoading(false);
				router.push(
					`/admin/projects/add-milestone?id=${projectId}`
				);
			}
		} catch (error: any) {
			setIsLoading(false);
			setError(error?.message || "An error occurred");
		}
	};

	return (
		<ScrollArea className="max-h-[75vh]">
			<form onSubmit={handleSubmit} className="space-y-4">

				<div>
					<Label>Spoc Name</Label>
					<Input
						name="spocPerson"
						value={form.spocPerson}
						onChange={handleChange}
						required
					/>
				</div>

				<div>
					<Label>Number</Label>
					<Input
						name="spocPersonMobile"
						value={form.spocPersonMobile}
						onChange={handleChange}
						required
					/>
				</div>

				<div>
					<Label>Email</Label>
					<Input
						name="spocPersonEmail"
						value={form.spocPersonEmail}
						onChange={handleChange}
						required
					/>
				</div>

				<div>
					<Label>Designation</Label>
					<Input
						name="spocPersonDesignation"
						value={form.spocPersonDesignation}
						onChange={handleChange}
						required
					/>
				</div>

				<div>
					<Label>Type of Donor</Label>
					<Select
						onValueChange={(val) =>
							setForm((prev) => ({
								...prev,
								donorType: val,
							}))
						}
					>
						<SelectTrigger>
							<SelectValue placeholder="Select Donor Type" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="private">Private</SelectItem>
							<SelectItem value="government">
								Government
							</SelectItem>
							<SelectItem value="individual">
								Individual
							</SelectItem>
							<SelectItem value="selfFinance">
								Self Finance
							</SelectItem>
							<SelectItem value="other">Other</SelectItem>
						</SelectContent>
					</Select>
				</div>

				{form.donorType === "other" && (
					<div>
						<Label>Donor Type Name</Label>
						<Input
							name="donorTypeName"
							value={form.donorTypeName}
							onChange={handleChange}
						/>
					</div>
				)}

				<div>
					<Label>Type of Fund</Label>
					<Select
						onValueChange={(val) =>
							setForm((prev) => ({
								...prev,
								fundType: val,
							}))
						}
					>
						<SelectTrigger>
							<SelectValue placeholder="Select Fund Type" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="person">Person</SelectItem>
							<SelectItem value="donation">
								Donation
							</SelectItem>
							<SelectItem value="csr">CSR</SelectItem>
							<SelectItem value="aid">
								Government in AID
							</SelectItem>
							<SelectItem value="other">Other</SelectItem>
						</SelectContent>
					</Select>
				</div>

				{form.fundType === "other" && (
					<div>
						<Label>Fund Type Name</Label>
						<Input
							name="fundTypeName"
							value={form.fundTypeName}
							onChange={handleChange}
						/>
					</div>
				)}

				<p className="text-sm text-red-500">{error}</p>

				<div className="flex justify-end">
					<Button type="submit" disabled={isLoading}>
						{isLoading ? "Submitting.." : "Submit"}
					</Button>
				</div>
			</form>
		</ScrollArea>
	);
}