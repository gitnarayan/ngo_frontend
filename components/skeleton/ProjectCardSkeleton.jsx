import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

function ProjectCardSkeleton() {
	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-2xl text-blue-800 pr-4">
					<Skeleton className="h-6 w-40" />
				</CardTitle>
				<CardDescription>
					<Skeleton className="h-4 w-28 mt-2" />
				</CardDescription>
			</CardHeader>
			<CardContent className="space-y-4">
				<div className="flex items-center gap-2">
					<Skeleton className="h-4 w-4 rounded-full" />
					<Skeleton className="h-4 w-48" />
				</div>
				<div className="grid grid-cols-2 sm:grid-cols-1 gap-4">
					<div className="flex items-center gap-2">
						<Skeleton className="h-4 w-4 rounded-full" />
						<Skeleton className="h-4 w-24" />
					</div>
					<div className="flex items-center gap-2">
						<Skeleton className="h-4 w-4 rounded-full" />
						<Skeleton className="h-4 w-32" />
					</div>
					<div className="flex items-center gap-2">
						<Skeleton className="h-4 w-4 rounded-full" />
						<Skeleton className="h-4 w-20" />
					</div>
					<div className="flex items-center gap-2">
						<Skeleton className="h-4 w-4 rounded-full" />
						<Skeleton className="h-4 w-28" />
					</div>
					<div className="flex items-center gap-2">
						<Skeleton className="h-4 w-4 rounded-full" />
						<Skeleton className="h-4 w-36" />
					</div>
				</div>

				<div className="bg-blue-50 border border-blue-200 rounded-xl py-2 px-3 mt-4 flex justify-between">
					<Skeleton className="h-4 w-20" />
					<Skeleton className="h-6 w-16 rounded-md" />
				</div>

				<div className="pt-4 border-t mt-4">
					<Skeleton className="h-4 w-40" />
				</div>
			</CardContent>
		</Card>
	);
}

export default ProjectCardSkeleton;
