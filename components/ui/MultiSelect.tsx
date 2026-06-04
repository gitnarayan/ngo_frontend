'use client';

import * as React from 'react';
import { Check, ChevronsUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
} from '@/components/ui/command';
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

export type Option = {
	label: string;
	value: string;
};

interface MultiSelectProps {
	options: Option[];
	value: string[];
	onChange: (selected: string[]) => void;
	placeholder?: string;
}

export function MultiSelect({
	options,
	value,
	onChange,
	placeholder = 'Select items...',
}: MultiSelectProps) {
	const [open, setOpen] = React.useState(false);

	const handleSelect = (val: string) => {
		if (value.includes(val)) {
			onChange(value.filter((v) => v !== val));
		} else {
			onChange([...value, val]);
		}
	};

	const selectedLabels = options
		.filter((opt) => value.includes(opt.value))
		.map((opt) => opt.label)
		.join(', ');

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<Button
					variant="outline"
					role="combobox"
					aria-expanded={open}
					className="w-full justify-between"
				>
					<span className={cn(!value.length && 'text-muted-foreground')}>
						{value.length ? selectedLabels : placeholder}
					</span>
					<ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
				</Button>
			</PopoverTrigger>

			<PopoverContent className="w-full p-0">
				<Command>
					<CommandInput placeholder="Search..." />
					<CommandEmpty>No options found.</CommandEmpty>
					<ScrollArea className="max-h-60">
						<CommandGroup>
							{options.map((opt) => (
								<CommandItem
									key={opt.value}
									onSelect={() => handleSelect(opt.value)}
								>
									<div
										className={cn(
											'mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary',
											value.includes(opt.value) && 'bg-primary text-white'
										)}
									>
										{value.includes(opt.value) && <Check className="h-3 w-3" />}
									</div>
									{opt.label}
								</CommandItem>
							))}
						</CommandGroup>
					</ScrollArea>
				</Command>
			</PopoverContent>
		</Popover>
	);
}
