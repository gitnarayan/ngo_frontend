import React from 'react'
import { Skeleton } from "@/components/ui/skeleton"

function Loader() {
	return (
		<>
			{[ ...Array(4) ].map((_, index) => (
				<div key={index} className="bg-gray-50 mt-2 relative">
					{/* Dropdown Skeleton */}
					<div className="absolute right-3 top-3">
						<Skeleton className="w-6 h-6 rounded-full" />
					</div>

					{/* Card Skeleton */}
					<div className="border rounded-lg shadow-sm p-4 space-y-4">
						{/* Header */}
						<div>
							<Skeleton className="h-6 w-3/4 mb-2" />
							<Skeleton className="h-4 w-1/2" />
						</div>

						{/* Contact & Info */}
						<div className="space-y-2">
							<Skeleton className="h-4 w-2/3" />
							<div className="grid grid-cols-2 sm:grid-cols-1 gap-4">
								<Skeleton className="h-4 w-full" />
								<Skeleton className="h-4 w-full" />
								<Skeleton className="h-4 w-full" />
								<Skeleton className="h-4 w-full" />
								<Skeleton className="h-4 w-full" />
							</div>
						</div>

						{/* Footer */}
						<div className="pt-4 border-t mt-4">
							<Skeleton className="h-4 w-1/3" />
						</div>
					</div>
				</div>
			))}

		</>
	)
}

export default Loader