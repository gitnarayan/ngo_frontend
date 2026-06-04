"use client"

import {
	Tabs,
	TabsContent,
	TabsList,
	TabsTrigger,
} from "@/components/ui/tabs"
import TaskAssign from "./TaskAssign"
import ViewAssignTask from "./ViewAssignTask"
import AddSpocPerson from "@/components/Common/AddSpocPerson/AddSpocPerson"

export default function TaskAssignPage({ id }) {
	// console.log(id);
	return (
		<div className="w-full first-letter:flex-col gap-6">
			<Tabs defaultValue="assign_task">
				<TabsList>
					<TabsTrigger value="assign_task" >Assign Task</TabsTrigger>
					<TabsTrigger value="view_assign_task">View Assign Task</TabsTrigger>
					<TabsTrigger value="add_spoc_person">Spoc Person</TabsTrigger>
				</TabsList>

				<TabsContent value="assign_task">
					<TaskAssign id={id} />
				</TabsContent>
				<TabsContent value="view_assign_task">
					<ViewAssignTask id={id} />
				</TabsContent>
				<TabsContent value="add_spoc_person">
					<AddSpocPerson />
				</TabsContent>
			</Tabs>



		</div>
	)
}
