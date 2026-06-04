import React from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CalendarDays, Phone, Mail, Briefcase, MapPin, FileText } from "lucide-react";
import { useRouter } from "next/navigation";
import { Badge } from '@/components/ui/badge';

function ProjectCardData({ data }) {
	const route = useRouter();

	return (
		<>
			<Card>
				<CardHeader>
					<CardTitle className="text-2xl text-blue-800 pr-4 cursor-pointer hover:text-blue-900" onClick={() => route.push(`/admin/project-details/${data?._id}`)}>
						{data?.basicInfo?.title}
					</CardTitle>
					<CardDescription className="text-sm text-gray-500">
						{data?.basicInfo?.organization}
					</CardDescription>
				</CardHeader>
				<CardContent className="space-y-4">
					<div className="flex items-center gap-2 text-gray-500">
						<Briefcase className="w-4 h-4 text-gray-500" />
						<span>{data?.basicInfo?.name} ({data?.basicInfo?.designation})</span>
					</div>
					<div className="grid grid-cols-2 sm:grid-cols-1 gap-4 text-sm text-gray-700">
						<div className="flex items-center gap-2">
							<Phone className="w-4 h-4 text-gray-500" />
							<span>{data?.basicInfo?.mobile}</span>
						</div>
						<div className="flex items-center gap-2">
							<Mail className="w-4 h-4 text-gray-500" />
							<span>{data?.basicInfo?.email}</span>
						</div>
						<div className="flex items-center gap-2">
							<CalendarDays className="w-4 h-4 text-gray-500" />
							<span>
								{data?.basicInfo?.startDate
									? new Date(data.basicInfo.startDate).toLocaleDateString()
									: "N/A"}{" "}
								-{" "}
								{data?.basicInfo?.endDate
									? new Date(data.basicInfo.endDate).toLocaleDateString()
									: "N/A"}
							</span>
						</div>
						<div className="flex items-center gap-2">
							<MapPin className="w-4 h-4 text-gray-500" />
							<span>{data?.location?.district}, {data?.location?.state}</span>
						</div>
						<div className="flex items-center gap-2">
							<FileText className="w-4 h-4 text-gray-500" />
							<span className='line-clamp-4'>{data?.indicators?.targetBeneficiaries}</span>
						</div>
					</div>

					<div className="bg-blue-50 border border-blue-200 rounded-xl py-2 px-3 mt-4 flex justify-between">
						<p className="text-sm text-blue-800 font-semibold mb-1">Status</p>
						{/* <Badge className='capitalize'>{data?.status}</Badge> */}
						<Badge variant={`${data?.status === 'rejected' ? 'destructive' : data?.status === 'active' ? 'active' : data?.status === 'completed' ? 'success' : 'secondary'}`} className={`capitalize`}>
							{data?.status}
						</Badge>
					</div>

					<div className="pt-4 border-t mt-4 text-sm text-gray-900 font-semibold">
						Total Project Cost: ₹{data?.basicInfo?.totalCost}
					</div>
				</CardContent>
			</Card>
		</>
	)
}

export default ProjectCardData;