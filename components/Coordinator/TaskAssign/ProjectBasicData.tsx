'use client';

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

type Props = {
	data: any; // Replace with proper TypeScript type if needed
};

export default function ProjectBasicData({ data }: Props) {
	const { title, organization, totalCost, duration, name, designation } = data.basicInfo;
	const { district, state } = data.location;
	const { status } = data;
	const createdAt = new Date(data.createdAt).toLocaleDateString("en-IN", {
		year: "numeric",
		month: "short",
		day: "numeric",
	});

	return (
		<Card className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 shadow-md border rounded-2xl hover:shadow-lg transition-all">
			<div className="flex-1 min-w-0 space-y-1">
				<h2 className="text-lg font-semibold truncate">{title}</h2>
				<p className="text-sm text-muted-foreground truncate">
					{organization} • {district}, {state}
				</p>
				<div className="flex items-center gap-3 flex-wrap mt-2">
					<Badge variant="outline">₹ {parseInt(totalCost).toLocaleString()}</Badge>
					<Badge variant="outline">{duration}</Badge>
					<Badge
						className={cn(
							"capitalize",
							status === "active" ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-600"
						)}
					>
						{status}
					</Badge>
				</div>
				<p className="text-xs text-muted-foreground mt-1">Created on: {createdAt}</p>
			</div>
			<div className="mt-2 md:mt-0 flex-shrink-0">
				<Button variant="outline" asChild>
					<a href={data.pdfUpload?.url} target="_blank" rel="noopener noreferrer">
						View PDF <ArrowRight className="ml-2 h-4 w-4" />
					</a>
				</Button>
			</div>
		</Card>
	);
}
