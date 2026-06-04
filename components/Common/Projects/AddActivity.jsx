"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Check, ChevronsUpDown, Loader2 } from "lucide-react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Badge } from "@/components/ui/badge"
import { addNewActivity } from "@/store/features/milestone-slice"


const FormSchema = z.object({
	activity: z.string({ required_error: "Please select an activity." }),
});

export function AddActivity({ addActivity }) {
	const dispatch = useDispatch()
	const [ activities, setActivities ] = useState([]);
	const [ searchValue, setSearchValue ] = useState("");
	const [ loading, setLoading ] = useState(false);
	const [ open, setOpen ] = useState(false);

	const form = useForm({
		resolver: zodResolver(FormSchema),
	})

	const allActivity = useSelector((state) => state.milestone.allActivity)

	useEffect(() => {
		console.log(allActivity);
		setActivities(allActivity?.data?.projectActivity)
	}, [ allActivity ]);


	function handelSelectValue(ac) {
		form.setValue("activity", ac.activityName)
		addActivity(ac?._id);
		setOpen(false); // Close the popup when an option is selected
		// toast("You submitted the following values", {
		// 	description: (
		// 		<pre className="mt-2 w-[320px] rounded-md bg-neutral-950 p-4">
		// 			<code className="text-white">{JSON.stringify(data, null, 2)}</code>
		// 		</pre>
		// 	),
		// })
	}

	const handelAddActivityList = async () => {
		console.log("Search Value:", searchValue);
		try {
			setLoading(true)
			const res = await dispatch(addNewActivity({ activityName: searchValue })).unwrap();
			console.log(res);
		} catch (error) {
			console.log(error);
		} finally {
			setLoading(false)
		}

	}

	return (
		<Form {...form}>
			{/* onSubmit={form.handleSubmit(onSubmit)}  */}
			<form className="space-y-6">
				<FormField
					control={form.control}
					name="activity"
					render={({ field }) => (
						<FormItem className="flex flex-col">
							<Popover open={open} onOpenChange={setOpen}>
								<PopoverTrigger asChild>
									<FormControl>
										<Button
											variant="outline"
											role="combobox"
											className={cn(!field.value && "text-muted-foreground")}
										>
											<div className="w-full flex justify-between">
												<p className="mt-[2px]">{field.value ? activities?.find((ac) => ac?.activityName === field.value)?.activityName : "Select activity"}</p>
												<ChevronsUpDown className="opacity-50" />
											</div>
										</Button>
									</FormControl>
								</PopoverTrigger>
								<PopoverContent align='start' className="p-0">
									<Command>
										<div className="w-96 relative">
											<CommandInput
												placeholder="Search activity..."
												className="milestonesSearch h-9"
												value={searchValue}
												onValueChange={setSearchValue}
											/>
											<Badge variant='secondary' className="hover:bg-slate-300 cursor-pointer h-6 absolute right-1 top-2" onClick={handelAddActivityList}>{loading ? <Loader2 size={12} className="animate-spin" /> : 'Add'}</Badge>
										</div>
										<CommandList>
											<CommandEmpty className="p-2 space-y-2 text-center">
												<p>No match found</p>
											</CommandEmpty>
											<CommandGroup>
												{/* <Button variant='outline' size='sm' className="mb-2" onClick={handelAddActivityList}>Save this activity</Button> */}
												{activities?.map((ac) => (
													<CommandItem
														value={ac?.activityName}
														key={ac?._id}
														onSelect={() => handelSelectValue(ac)}
													>
														{ac?.activityName}
														<Check className={cn("ml-auto", ac?.activityName === field.value ? "opacity-100" : "opacity-0")} />
													</CommandItem>
												))}
											</CommandGroup>
										</CommandList>
									</Command>
								</PopoverContent>
							</Popover>

							<FormMessage />
						</FormItem>
					)}
				/>
				{/* <Button type="submit">Submit</Button> */}
			</form>
		</Form>
	)
}
