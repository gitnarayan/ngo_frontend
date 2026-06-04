import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import TaskCard from '../Coordinator/TaskAssign/TaskCard';

function TaskDateTable({ monthlyTask, task }) {
	const today = new Date();
	const [ month, setMonth ] = useState(today.getMonth());
	const [ year, setYear ] = useState(today.getFullYear());
	// const [ selectedDate, setSelectedDate ] = useState(null);
	// const [ isDialogOpen, setIsDialogOpen ] = useState(false);

	const generateDaysInMonth = (year, month) => {
		const date = new Date(year, month, 1);
		const days = [];
		while (date.getMonth() === month) {
			days.push(new Date(date));
			date.setDate(date.getDate() + 1);
		}
		return days;
	};
	// console.log("selectedDate: ", selectedDate);
	const days = generateDaysInMonth(year, month);

	const formatDate = (date) =>
		`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

	const handleDayClick = (day) => {
		const formatted = formatDate(day);
		if (monthlyTask[ formatted ]) {
			task(monthlyTask[ formatted ])
			// setSelectedDate({ date: formatted, items: monthlyTask[ formatted ] });
			// setIsDialogOpen(true);
		}
	};

	return (
		<>
			<div className="grid grid-cols-7 gap-2 text-center">
				{[ "Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat" ].map((d) => (
					<div key={d} className="font-semibold">{d}</div>
				))}
				{Array(days[ 0 ].getDay()).fill(null).map((_, i) => (
					<div key={"empty-" + i}></div>
				))}
				{days?.map((day) => {
					const formatted = formatDate(day);
					const hasBooking = monthlyTask[ formatted ];
					const isToday = formatDate(day) === formatDate(today);

					return (
						<Card
							key={day}
							onClick={() => handleDayClick(day)}
							className={`h-12 p-2 flex flex-col items-center justify-center text-sm border cursor-pointer 
										${hasBooking ? 'bg-red-200' : 'bg-green-200 cursor-not-allowed'}
										${isToday ? 'ring-2 ring-blue-500' : ''}`}
						>
							<div>{day?.getDate()}</div>
							{hasBooking && (
								<div className="text-xs text-gray-800">{monthlyTask[ formatted ].length} Task(s)</div>
							)}
						</Card>
					);
				})}
			</div>

			{/* <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Tasks on {selectedDate?.date}</DialogTitle>
					</DialogHeader>
					<div className="space-y-4">
						{selectedDate?.items.map((data) => (
							<Card key={data._id} className="p-4 text-sm border shadow">
								<CardHeader>
									<CardTitle className="text-lg font-semibold">
										{data?.projectId.basicInfo.title} - {data?.projectActivityId.activityName}
									</CardTitle>
								</CardHeader>
								<div className="flex justify-between">
									<span className="font-medium">Status:</span>
									<Badge className='capitalize'>{data.activityConducted}</Badge>
								</div>

								<div>
									<p><span className="font-medium">Project:</span> {data.projectId.basicInfo.title}</p>
									<p><span className="font-medium">Awareness Type:</span> {data.awarenessType}</p>
								</div>

								<div>
									<p><span className="font-medium">Assigned By:</span> {data.assignedBy.name} ({data.assignedBy.email})</p>
									<p><span className="font-medium">Assigned To:</span> {data.assignedTo.name} ({data.assignedTo.email})</p>
								</div>

								<div>
									<p className="font-medium">Helpers:</p>
									<ul className="list-disc list-inside ml-4">
										{data.assignedToHelper.map(helper => (
											<li key={helper._id}>{helper.name} ({helper.email})</li>
										))}
									</ul>
								</div>

								<div>
									<p><span className="font-medium">SPOC:</span> {data.spocUser.name} ({data.spocUser.mobile})</p>
									<p><span className="font-medium">Engagement:</span> {data.spocUser.natureOfEngagement}</p>
								</div>

								<div>
									<p><span className="font-medium">Address:</span> {data.address}</p>
									<p><span className="font-medium">ZIP Code:</span> {data.zipCode}</p>
								</div>

								<div>
									<p><span className="font-medium">Start:</span> {new Date(data.startDateWithTime).toLocaleString()}</p>
									<p><span className="font-medium">End:</span> {new Date(data.endDateWithTime).toLocaleString()}</p>
								</div>

							</Card>
						))}
					</div>
				</DialogContent>
			</Dialog> */}
			{/* <div className='mt-10 border p-4 rounded-lg space-y-4 lg:space-y-0 lg:grid grid-cols-2 gap-4'>
				{selectedDate?.items.map((task) => (
					<TaskCard task={task} />
				))}
			</div> */}

		</>
	)
}

export default TaskDateTable