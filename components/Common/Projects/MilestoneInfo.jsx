"use client"

import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Pencil } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// eslint-disable-next-line react/prop-types
const MilestoneInfo = ({ data, installment, total, addInstallment = true }) => {

	// eslint-disable-next-line react/prop-types
	const { basicInfo, budget } = data || {};
	// console.log(data);
	const [ showConfirmDialog, setShowConfirmDialog ] = useState(false);
	const [ instValue, setInstValue ] = useState();

	useEffect(() => {
		setInstValue(total)
	}, [ total ]);

	const handelAdd = () => {
		installment(instValue);
		setShowConfirmDialog(false);
	}


	return (
		<div className="space-y-6 mx-auto">
			{data &&
				<Card>
					<CardHeader>
						<CardTitle>{basicInfo?.title}</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4 border-t pt-4">
						<div className="grid grid-cols-3 gap-4">
							<div>
								<p className="font-semibold text-sm">Organization:</p>
								<p className="text-muted-foreground text-sm">{basicInfo?.organization}</p>
							</div>
							<div>
								<p className="font-semibold text-sm">Name:</p>
								<p className="text-muted-foreground text-sm">{basicInfo?.name}</p>
							</div>
							<div>
								<p className="font-semibold text-sm">Email:</p>
								<p className="text-muted-foreground text-sm">{basicInfo?.email}</p>
							</div>

							<div>
								<p className="font-semibold text-sm">Mobile:</p>
								<p className="text-muted-foreground text-sm">{basicInfo?.mobile}</p>
							</div>
							{/* <div>
							<p className="font-semibold text-sm">Mobile:</p>
							<p className="text-muted-foreground text-sm">{basicInfo?.mobile}</p>
						</div> */}
							<div>
								<p className="font-semibold text-sm">Total Cost:</p>
								<p className="text-muted-foreground text-sm">₹ {budget}</p>
							</div>
							{addInstallment && <div>
								<p className="font-semibold text-sm">Add Installment :</p>
								<p className="text-muted-foreground text-sm flex gap-2 items-end" onClick={() => setShowConfirmDialog(true)}>
									<span>{instValue || '_'}</span>&nbsp;<Pencil size={16} className="cursor-pointer text-blue-400" /></p>
							</div>}

						</div>
					</CardContent>
				</Card>
			}

			<Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Add Installment</DialogTitle>
					</DialogHeader>
					<Input type="number" value={instValue} onChange={(e) => setInstValue(e.target.value)} />
					<DialogFooter>
						<Button onClick={handelAdd}>
							Add
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
			{/* <Card>
				<CardHeader>
					<CardTitle>Budget Summary</CardTitle>
				</CardHeader>
				<CardContent>
					<p className="text-xl font-bold">Final Total: ${budget?.toLocaleString()}</p>
				</CardContent>
			</Card> */}
		</div>
	);
};

export default MilestoneInfo;
