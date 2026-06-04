'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogFooter
} from '@/components/ui/dialog'
import { format } from 'date-fns'
import apiClient from '@/lib/apiClient'
import { Loader2 } from 'lucide-react'

export default function AttendanceCard() {
	const [open, setOpen] = useState(false)
	const [checkoutDialogOpen, setCheckoutDialogOpen] = useState(false)

	const [isEligible, setIsEligible] = useState(false)
	const [isCheckedIn, setIsCheckedIn] = useState(false)
	const [isCheckedOut, setIsCheckedOut] = useState(false)
	const [canCheckIn, setCanCheckIn] = useState(false)
	const [canCheckOut, setCanCheckOut] = useState(false)

	const [checkInTime, setCheckInTime] = useState(null)
	const [checkOutTime, setCheckOutTime] = useState(null)
	const [loading, setLoading] = useState(false)
	const [statusLoading, setStatusLoading] = useState(true)
	const [message, setMessage] = useState('')

	// Check today's attendance status on page load
	useEffect(() => {
		const checkTodayStatus = async () => {
			try {
				setStatusLoading(true)
				const res = await apiClient.get('/attendance/today-status')
				const data = res.data.data

				setIsCheckedIn(data.hasCheckedIn || false)
				setIsCheckedOut(data.hasCheckedOut || false)
				setCanCheckIn(data.canCheckIn || false)
				setCanCheckOut(data.canCheckOut || false)
				setMessage(data.message || '')

				// Set check-in/check-out times if available
				if (data.attendance) {
					if (data.attendance.checkInTime) {
						setCheckInTime(new Date(data.attendance.checkInTime))
					}
					if (data.attendance.checkOutTime) {
						setCheckOutTime(new Date(data.attendance.checkOutTime))
					}
				}
			} catch (err) {
				console.error('Failed to fetch today status:', err)
				// On error, default to can check in
				setCanCheckIn(true)
			} finally {
				setStatusLoading(false)
			}
		}

		checkTodayStatus()

		// Also set time eligibility
		const now = new Date()
		const hours = now.getHours()
		setIsEligible(hours >= 9 && hours < 20)
	}, [])

	/* ---------------- CHECK-IN ---------------- */
	const confirmCheckIn = async () => {
		try {
			setLoading(true)

			const res = await apiClient.post('/attendance/check-in', {
				isRemote: false,
				location: {}
			})

			const data = res.data.data
			setCheckInTime(new Date(data.checkInTime))
			setIsCheckedIn(true)
			setCanCheckIn(false)
			setCanCheckOut(true)
			setOpen(false)
			setMessage('Checked in successfully!')
		} catch (err) {
			alert(err?.response?.data?.message || 'Check-in failed')
		} finally {
			setLoading(false)
		}
	}

	/* ---------------- CHECK-OUT ---------------- */
	const confirmCheckOut = async () => {
		try {
			setLoading(true)

			const res = await apiClient.post('/attendance/check-out')

			const data = res.data.data
			setCheckOutTime(new Date(data.checkOutTime))
			setIsCheckedOut(true)
			setCanCheckOut(false)
			setCheckoutDialogOpen(false)
			setMessage('Checked out successfully!')
		} catch (err) {
			alert(err?.response?.data?.message || 'Check-out failed')
		} finally {
			setLoading(false)
		}
	}

	// Show loading spinner while fetching status
	if (statusLoading) {
		return (
			<div className="w-full mx-auto mb-10 p-6 border rounded-xl shadow-lg">
				<h2 className="text-3xl font-bold text-gray-700">Today Attendance</h2>
				<div className="flex items-center justify-center py-8">
					<Loader2 className="h-8 w-8 animate-spin text-gray-500" />
					<span className="ml-2 text-gray-500">Loading...</span>
				</div>
			</div>
		)
	}

	return (
		<div className="w-full mx-auto mb-10 p-6 border rounded-xl shadow-lg">
			<h2 className="text-3xl font-bold text-gray-700">Today Attendance</h2>
			<p className="text-sm text-gray-600 mt-1 mb-4">
				You can check in once between 9:00 AM and 8:00 PM.
			</p>

			{message && (
				<p className="text-sm text-blue-600 mb-4">{message}</p>
			)}

			{/* CHECK IN BUTTON - Show when canCheckIn is true */}
			{canCheckIn && (
				<Button
					onClick={() => setOpen(true)}
					disabled={!isEligible || loading}
					className="bg-gray-700 hover:bg-gray-800"
				>
					Check In
				</Button>
			)}

			{/* CHECKED IN - Show when checked in but not checked out */}
			{isCheckedIn && !isCheckedOut && (
				<div className="space-y-2">
					{checkInTime && (
						<p className="text-green-600 font-medium">
							<span className="text-gray-700">Checked in at: </span>
							{format(checkInTime, 'PPP p')}
						</p>
					)}
					{canCheckOut && (
						<Button
							onClick={() => setCheckoutDialogOpen(true)}
							className="bg-gray-700 hover:bg-gray-800"
							disabled={loading}
						>
							Check Out
						</Button>
					)}
				</div>
			)}

			{/* DONE - Show when both check-in and check-out are done */}
			{isCheckedIn && isCheckedOut && (
				<div className="space-y-2">
					{checkInTime && (
						<p className="text-green-600 font-medium">
							<span className="text-gray-700">Checked-In: </span>
							{format(checkInTime, 'PP p')}
						</p>
					)}
					{checkOutTime && (
						<p className="text-blue-600 font-medium">
							<span className="text-gray-700">Checked-Out: </span>
							{format(checkOutTime, 'PP p')}
						</p>
					)}
					<Button disabled className="bg-gray-400 cursor-not-allowed">
						Attendance Done
					</Button>
				</div>
			)}

			{/* CHECK-IN DIALOG */}
			<Dialog open={open} onOpenChange={setOpen}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Confirm Check-In</DialogTitle>
						<DialogDescription>
							Date: {format(new Date(), 'PPP')} <br />
							Time: {format(new Date(), 'p')}
						</DialogDescription>
					</DialogHeader>
					<DialogFooter>
						<Button variant="outline" onClick={() => setOpen(false)}>
							Cancel
						</Button>
						<Button onClick={confirmCheckIn} disabled={loading}>
							{loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
							Confirm
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>

			{/* CHECK-OUT DIALOG */}
			<Dialog open={checkoutDialogOpen} onOpenChange={setCheckoutDialogOpen}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Confirm Check-Out</DialogTitle>
						<DialogDescription>
							Date: {format(new Date(), 'PPP')} <br />
							Time: {format(new Date(), 'p')}
						</DialogDescription>
					</DialogHeader>
					<DialogFooter>
						<Button variant="outline" onClick={() => setCheckoutDialogOpen(false)}>
							Cancel
						</Button>
						<Button onClick={confirmCheckOut} disabled={loading}>
							{loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
							Confirm
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	)
}
