'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { getAssignTask } from "@/store/features/Common-slice"
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { RotateCcw } from 'lucide-react';
import TaskCard from "./TaskCard"

export default function ViewAssignTask({ id }) {
	const dispatch = useDispatch();
	const today = new Date();
	const [ currentDay, setCurrentDay ] = useState('');
	const [ month, setMonth ] = useState(today.getMonth());
	const [ year, setYear ] = useState(today.getFullYear());
	const [ selectedDate, setSelectedDate ] = useState(null);
	const [ isDialogOpen, setIsDialogOpen ] = useState(false);
	const [ monthlyTask, setMonthlyTask ] = useState([])
	const [ monthlyStatement, setMonthlyStatement ] = useState([])

	const [ filter, setFilter ] = useState({
		projectId: id,
		dateCombination: ''
	});
	const assignTaskList = useSelector((state) => state.CommonSlice.assignTask);
	const groupedTasks = assignTaskList?.data?.groupedTasks || [];

	console.log("groupedTasks-", groupedTasks);
	// console.log("monthlyStatement-", monthlyStatement);

	useEffect(() => {
		const taskMap = groupedTasks.reduce((acc, group) => {
			acc[ group._id ] = group?.tasks;
			return acc;
		}, {});
		const statementMap = groupedTasks.reduce((acc, group) => {
			acc[ group._id ] = group?.statusCounts;
			return acc;
		}, {});
		// console.log("taskMap-", taskMap);
		console.log("assignTaskList useEffect -", assignTaskList);
		setMonthlyTask(taskMap)
		setMonthlyStatement(statementMap);
	}, [ assignTaskList ])


	useEffect(() => {
		console.log(filter);
		dispatch(getAssignTask(filter));
	}, [ dispatch, filter ]);


	const generateDaysInMonth = (year, month) => {
		const date = new Date(year, month, 1);
		const days = [];
		while (date.getMonth() === month) {
			days.push(new Date(date));
			date.setDate(date.getDate() + 1);
		}
		return days;
	};

	const days = generateDaysInMonth(year, month);

	// const handleMonthChange = (value) => setMonth(parseInt(value));
	// const handleYearChange = (value) => setYear(parseInt(value));

	const updateMonthYear = (type, value) => {
		const parsedValue = parseInt(value);
		if (type === 'month') {
			setMonth(parsedValue);
			setFilter((pre) => ({ ...pre, dateCombination: `${year}-${parsedValue + 1}` }));
			// console.log("Selected month:", `${year}-${parsedValue + 1}`);
		} else {
			setYear(parsedValue);
			setFilter((pre) => ({ ...pre, dateCombination: `${parsedValue + 1}-${month}` }));
			// console.log("Selected year:", `${parsedValue + 1}-${month}`);
		}
	};

	const handleDayClick = (day) => {
		const formatted = formatDate(day);
		setCurrentDay(formatted);
		if (monthlyTask[ formatted ]) {
			setSelectedDate({ date: formatted, items: monthlyTask[ formatted ] });
			setIsDialogOpen(true);
		}
	};

	const monthNames = [
		"January", "February", "March", "April", "May", "June", 
		"July", "August", "September", "October", "November", "December"
	];

	const years = Array.from({ length: 26 }, (_, i) => today.getFullYear() + i);

	const formatDate = (date) =>
		`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

	const handleReset = () => {
		setMonth(today.getMonth());
		setYear(today.getFullYear());
		setFilter((pre) => ({ ...pre, dateCombination: `${today.getFullYear()}-${today.getMonth() + 1}` }));
		// console.log("Reset to:", `${today.getFullYear()}-${today.getMonth() + 1}`);
	};

	return (
		<>
			<Card className="p-4  mt-6">
				<div className="flex gap-4 w-full justify-end">
					<div className="flex space-x-4">
						<Select value={month?.toString()} onValueChange={(value) => updateMonthYear('month', value)}>
							<SelectTrigger className="w-[180px]">
								<SelectValue placeholder="Select month" />
							</SelectTrigger>
							<SelectContent>
								{monthNames?.map((m, index) => (
									<SelectItem key={index} value={index.toString()}>
										{m}
									</SelectItem>
								))}
							</SelectContent>
						</Select>

						<Select value={year.toString()} onValueChange={(value) => updateMonthYear('year', value)}>
							<SelectTrigger className="w-[120px]">
								<SelectValue placeholder="Select year" />
							</SelectTrigger>
							<SelectContent>
								{years?.map((y) => (
									<SelectItem key={y} value={y.toString()}>
										{y}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
						<Button variant='ghost' onClick={handleReset}><RotateCcw /></Button>
					</div>
				</div>
				<div className="grid grid-cols-7 gap-2 text-center mt-6">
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
						const isSelected = formatted === currentDay;

						// console.log("monthlyStatement[ formatted ]?.cancelled-", monthlyStatement[ formatted ]?.cancelled);
						return (
							<Card
								key={day}
								onClick={() => handleDayClick(day)}
								className={`relative p-2 h-14 flex flex-col text-sm border 
                ${hasBooking ? 'bg-red-200 cursor-pointer ' : 'bg-green-200'}
                ${isToday ? 'ring-2 ring-gray-400' : ''}
								 ${isSelected && hasBooking ? 'ring-2 ring-blue-400' : ''}`}
							>
								<div className='absolute top-1.5 right-2'>{day?.getDate()}</div>
								<div className='flex gap-2 pt-5'>
									{hasBooking && (
										<div className="text-xs text-gray-800 w-5 h-5 rounded-full bg-white flex justify-center items-center">{monthlyTask[ formatted ].length}</div>
									)}
									{monthlyStatement[ formatted ]?.pending &&
										<div className="text-xs text-white w-5 h-5 rounded-full bg-gray-500 flex justify-center items-center">{monthlyStatement[ formatted ]?.pending}</div>
									}
									{monthlyStatement[ formatted ]?.reschedule &&
										<div className="text-xs text-white w-5 h-5 rounded-full bg-yellow-500 flex justify-center items-center">{monthlyStatement[ formatted ]?.reschedule}</div>
									}
									{monthlyStatement[ formatted ]?.pending_cancel_approval &&
										<div className="text-xs text-white w-5 h-5 rounded-full bg-orange-500 flex justify-center items-center">{monthlyStatement[ formatted ]?.pending_cancel_approval}</div>
									}
									{monthlyStatement[ formatted ]?.cancelled &&
										<div className="text-xs text-white w-5 h-5 rounded-full bg-red-500 flex justify-center items-center">{monthlyStatement[ formatted ]?.cancelled}</div>
									}
									{monthlyStatement[ formatted ]?.conducted &&
										<div className="text-xs text-white w-5 h-5 rounded-full bg-blue-500 flex justify-center items-center">{monthlyStatement[ formatted ]?.conducted}</div>
									}
									{monthlyStatement[ formatted ]?.inProgress &&
										<div className="text-xs text-white w-5 h-5 rounded-full bg-sky-500 flex justify-center items-center">{monthlyStatement[ formatted ]?.inProgress}</div>
									}
									{monthlyStatement[ formatted ]?.completed &&
										<div className="text-xs text-white w-5 h-5 rounded-full bg-green-500 flex justify-center items-center">{monthlyStatement[ formatted ]?.completed}</div>
									}
								</div>
							</Card>
						);
					})}
				</div>
			</Card>
			<div className="flex space-x-4 border py-2 px-3 rounded mt-4">
				{/* total */}
				<div className="flex items-center space-x-1">
					<span className="w-3 h-3 rounded-full bg-white border-2"></span>
					<span className="text-sm">Total</span>
				</div>
				{/* pending */}
				<div className="flex items-center space-x-1">
					<span className="w-3 h-3 rounded-full bg-gray-500"></span>
					<span className="text-sm">Pending</span>
				</div>
				{/* Cancel */}
				<div className="flex items-center space-x-1">
					<span className="w-3 h-3 rounded-full bg-red-500"></span>
					<span className="text-sm">Cancel</span>
				</div>

				{/* Reschedule */}
				<div className="flex items-center space-x-1">
					<span className="w-3 h-3 rounded-full bg-yellow-500"></span>
					<span className="text-sm">Reschedule</span>
				</div>

				{/* Conducted */}
				<div className="flex items-center space-x-1">
					<span className="w-3 h-3 rounded-full bg-blue-500"></span>
					<span className="text-sm">Conducted</span>
				</div>
				{/* in_progress */}
				<div className="flex items-center space-x-1">
					<span className="w-3 h-3 rounded-full bg-sky-500"></span>
					<span className="text-sm">In progress</span>
				</div>

				{/* Complete */}
				<div className="flex items-center space-x-1">
					<span className="w-3 h-3 rounded-full bg-green-500"></span>
					<span className="text-sm">Complete</span>
				</div>
			</div>

			{/* <p className=' mb-4 font-semibold text-xl px-4'>Date : {currentDay}</p> */}
			<div className='mt-10 border p-4 rounded-lg space-y-4 lg:space-y-0 lg:grid grid-cols-2 gap-4'>
				{selectedDate?.items.map((task) => (
					<TaskCard task={task} />
				))}
			</div>
		</>
	);
}
