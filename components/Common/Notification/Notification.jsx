'use client';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { format } from 'date-fns';
import { Pagination } from 'antd';
import 'antd/dist/reset.css';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getNotification } from '@/store/features/Common-slice'

export default function Notification() {
	const dispatch = useDispatch();

	const [ notifications, setNotifications ] = useState([])
	const noti = useSelector((state) => state.CommonSlice.notification)

	useEffect(() => {
		dispatch(getNotification());
	}, [ dispatch ]);

	useEffect(() => {
		setNotifications(noti?.data?.results || [])
	}, [ noti ]);

	// console.log(noti);

	return (
		<div className="mx-auto p-4">
			{/* <h1 className="text-2xl font-bold mb-4">Notifications</h1> */}
			<div className='mb-8'>
				<h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
				<p className="text-muted-foreground">
					Show only unread notification here
				</p>
			</div>
			{notifications?.map((n) => (
				<Card key={n._id} className={`mb-4 ${!n.isRead ? 'border-blue-500 border-2' : ''}`}>
					<CardHeader className="flex flex-row items-center justify-between">

						<div className="flex flex-col  text-sm text-muted-foreground">
							{n.sender && (
								<div className="flex items-center gap-3 mt-2 sm:mt-0">
									<Avatar className="h-8 w-8">
										<AvatarFallback>{n.sender.name[ 0 ]}</AvatarFallback>
									</Avatar>
									<div>
										<p className='mb-0'>From: {n.sender.name} ({n.sender.role})</p>
										<p className="text-xs mb-0">{n.sender.email}</p>
									</div>
								</div>
							)}

						</div>
						<p className="text-xs text-right text-gray-500">
							{format(new Date(n.createdAt), 'dd MMM yyyy, hh:mm a')}
						</p>

					</CardHeader>
					<CardContent>
						<div className='flex justify-between'>
							<CardTitle className="text-lg">{n.title}</CardTitle>
							<div>
								<Badge variant={n.isRead ? 'secondary' : 'default'}>{n.isRead ? 'Read' : 'Unread'}</Badge>
							</div>
						</div>
						<p className="text-sm mb-2">{n.message}</p>
					</CardContent>
				</Card>
			))}

		</div>
	);
}