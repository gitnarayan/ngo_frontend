import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function ProjectDetailsSkeleton() {
	return (
		<div className="p-6 space-y-6">
			<div className="flex gap-12 items-center">
				<Button variant="outline" className="mb-2">
					<ArrowLeft />
				</Button>
				<Skeleton className="h-8 w-64" />
			</div>

			{/* Project Basic Info */}
			<Card>
				<CardHeader>
					<Skeleton className="h-6 w-1/2" />
				</CardHeader>
				<CardContent className="space-y-2">
					<Skeleton className="h-4 w-24" />
					<Skeleton className="h-4 w-1/3" />
					<Skeleton className="h-4 w-1/3" />
					<Skeleton className="h-4 w-1/3" />
				</CardContent>
			</Card>

			{/* Contact & Summary */}
			<Card>
				<CardHeader>
					<Skeleton className="h-5 w-40" />
				</CardHeader>
				<CardContent className="grid grid-cols-2 gap-4">
					{[ ...Array(4) ].map((_, i) => (
						<Skeleton key={i} className="h-4 w-full" />
					))}
					<Skeleton className="h-4 w-full col-span-2" />
				</CardContent>
			</Card>

			{/* Location */}
			<Card>
				<CardHeader>
					<Skeleton className="h-5 w-40" />
				</CardHeader>
				<CardContent className="space-y-2">
					<Skeleton className="h-4 w-2/3" />
					<Skeleton className="h-4 w-1/2" />
				</CardContent>
			</Card>

			{/* Problem Statement */}
			<Card>
				<CardHeader>
					<Skeleton className="h-5 w-48" />
				</CardHeader>
				<CardContent className="space-y-2">
					{[ ...Array(4) ].map((_, i) => (
						<Skeleton key={i} className="h-4 w-full" />
					))}
				</CardContent>
			</Card>

			{/* Indicators */}
			<Card>
				<CardHeader>
					<Skeleton className="h-5 w-40" />
				</CardHeader>
				<CardContent className="space-y-2">
					{[ ...Array(4) ].map((_, i) => (
						<Skeleton key={i} className="h-4 w-full" />
					))}
				</CardContent>
			</Card>

			{/* Budget Breakdown */}
			<Card>
				<CardHeader>
					<Skeleton className="h-5 w-40" />
				</CardHeader>
				<CardContent className="space-y-4">
					{[ ...Array(2) ].map((_, i) => (
						<div key={i} className="space-y-2">
							<Skeleton className="h-4 w-1/4" />
							<div className="grid grid-cols-6 gap-2">
								{[ ...Array(6) ].map((_, j) => (
									<Skeleton key={j} className="h-4 w-full" />
								))}
							</div>
							<Skeleton className="h-4 w-1/3 ml-auto" />
						</div>
					))}
					<Skeleton className="h-4 w-2/3" />
					<Skeleton className="h-4 w-1/2" />
				</CardContent>
			</Card>

			{/* Attached PDF */}
			<Card>
				<CardHeader>
					<Skeleton className="h-5 w-40" />
				</CardHeader>
				<CardContent>
					<Skeleton className="h-10 w-40" />
				</CardContent>
			</Card>
		</div>
	);
}
