import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export function MultiSelects({ options = [], selected = [], onChange }) {
	const [ open, setOpen ] = useState(false);

	const toggleSelection = (value) => {
		if (selected?.includes(value)) {
			onChange(selected.filter((v) => v !== value));
		} else {
			onChange([ ...selected, value ]);
		}
	};

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<Button variant="outline" className="w-full justify-start">
					{selected.length > 0
						? `${selected.length} selected`
						: "Select employees"}
				</Button>
			</PopoverTrigger>
			<PopoverContent className="w-[300px] max-h-[600px] overflow-y-auto">
				{options?.map((option) => (
					<div
						key={option.value}
						className="flex items-center gap-2 py-1 cursor-pointer"
						onClick={() => toggleSelection(option.value)}
					>
						<Checkbox checked={selected.includes(option.value)} />
						<span>{option.label}</span>
						{/* {selected?.includes(option?.value) && <Check size={16} />} */}
					</div>
				))}
			</PopoverContent>
		</Popover>
	);
}
