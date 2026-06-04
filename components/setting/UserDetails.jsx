"use client"
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Card, CardContent } from "@/components/ui/card";
import { getProfile } from "@/store/features/Common-slice";

const UserDetails = () => {
	const dispatch = useDispatch();
	const [ user, setUser ] = useState(null)
	const userData = useSelector((state) => state.CommonSlice.profileDetails);
	console.log("user-", user);

	useEffect(() => {
		setUser(userData?.data?.data)
	}, [ userData ]);

	useEffect(() => {
		dispatch(getProfile());
	}, [ dispatch ]);

	if (!user) return <p className="text-center mt-10">Loading...</p>;

	return (
		<div className="min-h-screen flex items-center justify-center p-6">
			<Card className="w-full max-w-xl shadow rounded-2xl bg-white/90 backdrop-blur-lg">
				<CardContent className="p-8">
					<h1 className="text-3xl font-bold text-gray-800 mb-4">
						User Information
					</h1>
					<div className="grid grid-cols-1 gap-4">
						<InfoRow label="Name" value={user?.name} />
						<InfoRow label="Email" value={user?.email} />
						<InfoRow label="SviTech ID" value={user?.svitechId} className='uppercase' />
						<InfoRow label="Role" value={user?.role} />
						<InfoRow label="Active" value={user?.active ? "Yes ✅" : "No ❌"} />
						<InfoRow label="Created By" value={user?.createdBy} />
						<InfoRow label="Created At" value={new Date(user.createdAt).toLocaleString()} />
						{/* <InfoRow label="User ID" value={user?.id} /> */}
					</div>
				</CardContent>
			</Card>
		</div>
	);
};

const InfoRow = ({ label, value }) => (
	<div className="flex justify-between items-center border-b border-gray-200 py-2">
		<span className="font-medium text-gray-600">{label}:</span>
		<span className="text-gray-800">{value}</span>
	</div>
);

export default UserDetails;
