import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MoreVertical } from "lucide-react";
import { useDispatch } from "react-redux";
import { conductTask, getDocumentList, submitActivity } from "@/store/employee/employeeTask-slice";
import { useToast } from "@/hooks/use-toast";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import ProjectForm from './ProjectForm';

const TaskActions = ({ taskId, isBeneficiaries, activityStatus, rescheduleStatus, }) => {
    const dispatch = useDispatch();
    const { toast } = useToast();
    const [ dialogType, setDialogType ] = useState(null);
    const [ reason, setReason ] = useState("");
    const [ rescheduleDate, setRescheduleDate ] = useState("");
    const [ isLoading, setIsLoading ] = useState(false);
    const [ isProjectCompleted, setIsProjectCompleted ] = useState(false);
    const [ beneficiaries, setBeneficiaries ] = useState("");
    const [ images, setImages ] = useState([]);
    const [ documents, setDocuments ] = useState([]);
    const [ description, setDescription ] = useState('');
    const [ apiEndPoint, setApiEndPoint ] = useState('');

    const handleOptionClick = (type) => {
        setDialogType(type);
    };

    const handleSubmit = async () => {
        if (dialogType === "conducted" && images.length < 3) {
            toast({ variant: "destructive", title: "Upload at least 3 images" });
            return;
        }
        const formData = new FormData();
        let localApiEndPoint = '';

        if (dialogType === "start") {
            formData.append("action", dialogType);
            localApiEndPoint = 'conduct';
        }
        if (dialogType === "cancel") {
            formData.append("activityReason", reason);
            localApiEndPoint = 'cancel';
        }
        if (dialogType === "reschedule") {
            formData.append("activityReason", reason);
            formData.append("suggestedDate", rescheduleDate);
            localApiEndPoint = 'reschedule';
        }
        if (dialogType === "conducted") {
            isBeneficiaries === false && formData.append("numberOfBeneficiaries", beneficiaries);
            formData.append("action", 'end')
            formData.append("description", description)
            localApiEndPoint = 'conduct';

            if (isProjectCompleted) {
                formData.append("isProjectCompleted", isProjectCompleted)
            }
            // Append images
            images.forEach((file, idx) => {
                formData.append("activityImage", file);
            });

            // Append documents
            documents.forEach((file, idx) => {
                formData.append("otherDocuments", file);
            });
        }

        try {
            setIsLoading(true)
            // console.log("apiEndPoint-", localApiEndPoint);
            const res = await dispatch(conductTask({ taskId, apiEndPoint: localApiEndPoint, formData })).unwrap();
            console.log(res);

            if (res?.status === 200) {
                toast({
                    variant: "success", title: "Submitted successfully", description: res?.message
                });
                setDialogType(null);
                setReason("");
                setRescheduleDate("");
                setBeneficiaries("");
                setImages([]);
                setDocuments([]);
            }
        } catch (error) {
            console.log(error);
            toast({
                variant: "destructive", title: "Submit failed!", description: error?.message
            });
        } finally {
            setIsLoading(false)
        }
    };
    return (
        <div className="">
            {/* absolute bottom-2 right-2 */}
            {/* <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-6 w-6 p-0">
                        <MoreVertical className="w-4 h-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    {activityStatus === "pending" && <>
                        <DropdownMenuItem onClick={() => handleOptionClick("start")}>Start</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleOptionClick("cancel")}>Cancel</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleOptionClick("reschedule")}>Reschedule</DropdownMenuItem>
                    </>}
                    {(activityStatus === 'inProgress') && <>
                        <DropdownMenuItem onClick={() => handleOptionClick("start")}>Start</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleOptionClick("conducted")}>Submit Data</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleOptionClick("projectForm")}>Fill Form</DropdownMenuItem>
                    </>}
                    {activityStatus === "conducted" && <>
                        <DropdownMenuItem onClick={() => handleOptionClick("conducted")}>Submit Data</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleOptionClick("projectForm")}>Fill Form</DropdownMenuItem>
                    </>}
                    {activityStatus === "completed" && <>
                        <DropdownMenuItem>Task Completed</DropdownMenuItem>
                    </>}
                    {activityStatus === "cancelled" && <>
                        <DropdownMenuItem>Task cancelled</DropdownMenuItem>
                    </>}
                </DropdownMenuContent>
            </DropdownMenu> */}
            <div className="flex flex-wrap gap-2">
                {activityStatus === "pending" && <>
                    <Button className="bg-yellow-500 text-white hover:bg-yellow-600" onClick={() => handleOptionClick("reschedule")}>
                        Reschedule
                    </Button>
                    <Button className="bg-red-600 text-white hover:bg-red-700" onClick={() => handleOptionClick("cancel")}>
                        Cancel
                    </Button>
                    <Button className="bg-green-600 text-white hover:bg-green-700" onClick={() => handleOptionClick("start")}>
                        Start
                    </Button>
                </>}

                {activityStatus === "inProgress" && <>
                    {/* <Button className="bg-green-600 text-white hover:bg-green-700" onClick={() => handleOptionClick("start")}>
                        Start
                    </Button> */}

                    <Button className="bg-indigo-600 text-white hover:bg-indigo-700" onClick={() => handleOptionClick("projectForm")}>
                        Fill Form
                    </Button>
                    <Button className="bg-blue-600 text-white hover:bg-blue-700" onClick={() => handleOptionClick("conducted")}>
                        Submit Data
                    </Button>
                </>}

                {activityStatus === "conducted" && <>
                    <Button className="bg-blue-600 text-white hover:bg-blue-700" onClick={() => handleOptionClick("conducted")}>
                        Submit Data
                    </Button>
                    <Button className="bg-indigo-600 text-white hover:bg-indigo-700" onClick={() => handleOptionClick("projectForm")}>
                        Fill Form
                    </Button>
                </>}

                {activityStatus === "completed" && (
                    <Button variant="ghost" disabled className="text-gray-500">Task Completed</Button>
                )}

                {activityStatus === "cancelled" && (
                    <Button variant="ghost" disabled className="text-gray-500">Task Cancelled</Button>
                )}
            </div>



            <Dialog open={!!dialogType} onOpenChange={(open) => !open && setDialogType(null)}>
                <DialogContent>
                    <DialogHeader>
                        {/* <DialogTitle>{dialogType === "cancel" ? "Cancel Task" : "Reschedule Task"}</DialogTitle> */}
                        <DialogTitle>
                            {dialogType === "conducted" ? "Submit Data" : dialogType === "cancel" ? "Cancel Task" : dialogType === "reschedule" ? "Reschedule Task" : dialogType === "start" ? "Start Task" : "Fill Form"}
                        </DialogTitle>
                        {dialogType === "start" &&
                            <p className="text-s myt-2 mb-6 text-gray-500">After clicking on submit button this task
                                will start</p>}
                    </DialogHeader>

                    {(dialogType === "cancel" || dialogType === "reschedule") && (<>
                        <Label
                            className='mt-1'>{dialogType === "cancel" ? 'Cancel reason' : 'Reschedule reason'}</Label>
                        <Textarea
                            placeholder="Enter reason"
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            className="mb-3"
                        />
                    </>)}

                    {dialogType === "reschedule" && (<>
                        <Label className=''>Suggest Date</Label>
                        <Input
                            type="date"
                            value={rescheduleDate}
                            onChange={(e) => setRescheduleDate(e.target.value)}
                            className="mb-3"
                        />
                    </>)}

                    {dialogType === "conducted" && (<div className="space-y-3">
                        {!isBeneficiaries && <div>
                            <Label className='mb-1'>Number of beneficiaries</Label>
                            <Input
                                type="number"
                                placeholder="Number of Beneficiaries"
                                value={beneficiaries}
                                onChange={(e) => setBeneficiaries(e.target.value)}
                            />
                        </div>}
                        <div>
                            <Label className='mb-1'>Upload Images <span
                                className="text-gray-600 text-xs">(Min 3)</span></Label>
                            <Input
                                type="file"
                                multiple
                                accept="image/*"
                                min={3}
                                onChange={(e) => setImages([ ...e.target.files ])}
                            />
                        </div>
                        <div>
                            <Label className='mb-1'>Upload Documents</Label>
                            <Input
                                type="file"
                                multiple
                                onChange={(e) => setDocuments([ ...e.target.files ])}
                            />
                        </div>
                        <div>
                            <Label className='mb-1'>Description</Label>
                            <Textarea
                                value={description}
                                placeholder="Write description"
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </div>

                        <div className="flex items-center gap-3 mt-2">
                            <Checkbox id="end"
                                checked={isProjectCompleted}
                                onCheckedChange={setIsProjectCompleted}
                            />
                            <Label htmlFor="end">Task Completed</Label>
                        </div>
                    </div>)}

                    {dialogType === "projectForm" &&
                        <div className="max-h-[80vh] overflow-y-auto border-2 rounded-md">
                            <ProjectForm taskId={taskId} setDialog={setDialogType} />
                        </div>
                    }

                    {dialogType !== "projectForm" && <Button onClick={handleSubmit}
                        disabled={isLoading}>{isLoading ? 'Submitting...' : dialogType === "start" ? "Start" : 'Submit'}</Button>}
                </DialogContent>
            </Dialog>
        </div >);
};

export default TaskActions;
