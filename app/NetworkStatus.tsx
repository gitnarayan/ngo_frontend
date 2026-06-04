'use client';

import React, { useEffect, useState } from 'react';

export default function NetworkStatus() {
	const [isOnline, setIsOnline] = useState(true);

	useEffect(() => {
		// console.log(navigator);
		setIsOnline(navigator.onLine);

		const goOnline = () => setIsOnline(true);
		const goOffline = () => setIsOnline(false);

		window.addEventListener('online', goOnline);
		window.addEventListener('offline', goOffline);

		return () => {
			window.removeEventListener('online', goOnline);
			window.removeEventListener('offline', goOffline);
		};
	}, []);

	if (!isOnline) {
		return (
			<div className='absolute top-0 w-full h-screen z-50 '>
				<div className="h-screen flex flex-col items-center justify-center  text-center bg-gray-100">
					<h1 className="text-3xl md:text-4xl font-bold text-red-600">{"You're Offline"}</h1>
					<p className="text-gray-600">Please check your internet connection.</p>
				</div>
			</div>
		);
	}

	return null;
}
