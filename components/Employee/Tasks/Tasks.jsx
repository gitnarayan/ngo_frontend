"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, } from "@/components/ui/card";
import { useDispatch, useSelector } from "react-redux";
import { getDalyTask } from "@/store/employee/employee-slice"
import { Badge } from "@/components/ui/badge";
import TaskDateTable from "@/components/Common/TaskDateTable";
import TaskActions from "../Tasks/TaskActions"
import moment from 'moment';
import { getDocumentList, getSubmittedBeneficiary } from "@/store/employee/employeeTask-slice";
import { Button } from "@/components/ui/button";
import { MoreVertical } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function EmployeeDashboard() {
  const dispatch = useDispatch();
  const [ monthlyTask, setMonthlyTask ] = useState([])
  const [ todayTask, setTodayTask ] = useState([])
  const [ popupOpen, setPopupOpen ] = useState(false);
  const [ beneficiaryData, setBeneficiaryData ] = useState([]);

  const dalyTask = useSelector((state) => state.employeeSlice.dalyTask)
  const submittedBeneficiary = useSelector((state) => state.employeeTask.submittedBeneficiary)

  const groupedTasks = dalyTask?.data?.groupedTasks || [];

  // const today = moment().format("YYYY-MM-DD");
  // console.log("taskData: ", taskData);

  useEffect(() => {
    const taskMap = groupedTasks.reduce((acc, group) => {
      acc[ group._id ] = group.tasks;
      return acc;
    }, {});
    setMonthlyTask(taskMap)
    // const todayTasks = taskMap[ today ] || [];
    // setTodayTask(todayTasks)

  }, [ dalyTask ])

  console.log("todayTask-", todayTask);
  console.log("submittedBeneficiary-", submittedBeneficiary);

  useEffect(() => {
    dispatch(getDalyTask());
    dispatch(getDocumentList());
    dispatch(getSubmittedBeneficiary(todayTask?._id));

  }, [ dispatch ])
  useEffect(() => {
    dispatch(getSubmittedBeneficiary(todayTask?._id));
  }, [ dispatch, todayTask?._id ])

  // Listen for submittedBeneficiary changes and update beneficiaryData
  useEffect(() => {
    if (submittedBeneficiary?.data) {
      setBeneficiaryData(submittedBeneficiary?.data?.data);
    }
  }, [ submittedBeneficiary ]);

  return (
    <>
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Assigned Task</h1>
        <p className="text-muted-foreground">
          View you daly task and task history
        </p>
      </div>

      <div className="space-y-6">

        <Card className="p-4 my-10">
          <TaskDateTable monthlyTask={monthlyTask} task={setTodayTask} />
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>My Tasks</CardTitle>
            <CardDescription>
              Tasks assigned to you across all projects
            </CardDescription>
          </CardHeader>
          <CardContent>

            <div className="lg:grid grid-cols-2 gap-x-6 gap-y-4">
              {todayTask?.length === 0
                ? <p className="mt-8 text-xl font-semibold text-center">Today task is not assign</p>
                : todayTask?.map((task) => (
                  <Card key={task._id} className="shadow-md border relative">
                    {/* <TaskActions
                    taskId={task?._id}
                    isBeneficiaries={task?.isBeneficiariesRequired}
                    activityStatus={task?.activityConducted}
                    rescheduleStatus={task?.rescheduleStatus}
                  /> */}
                    <CardHeader className='w-full flex flex-row justify-between'>
                      <CardTitle className="text-lg font-semibold flex items-center gap-2">
                        {task.projectId.basicInfo.title} - {task.projectActivityId.activityName}
                      </CardTitle>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical size={18} />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => {
                              dispatch(getSubmittedBeneficiary(task._id));
                              setPopupOpen(true);
                            }}
                          >
                            Details
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </CardHeader>

                    <CardContent className="space-y-2 text-sm">
                      <div className={`${(task.activityConducted === 'reschedule' || task.rescheduleStatus === 'rejected') && 'border px-3 py-2 rounded-md'}`}>
                        <div className="flex gap-4 mb-2">
                          <span className="font-medium">Status:</span>
                          <Badge
                            variant={
                              task.activityConducted === 'cancelled' ? 'destructive'
                                : task.activityConducted === 'reschedule' ? 'alert'
                                  : task.activityConducted === 'conducted' ? 'active'
                                    : task.activityConducted === 'completed' ? 'success'
                                      : 'secondary'
                            }
                            className={`capitalize ${task.activityConducted === 'inProgress' && 'bg-sky-500 text-white hover:bg-sky-600'}`}
                          >
                            {task?.activityConducted}
                          </Badge>
                        </div>
                        {task.rescheduleStatus &&
                          <div className="flex gap-4 mb-1">
                            <span className="font-medium">Reschedule Status: </span>
                            <p className="capitalize text-red-500 font-semibold">{task.rescheduleStatus}</p>
                          </div>}
                        {(task.activityConducted === 'reschedule' || task.rescheduleStatus === 'rejected') && (
                          <>
                            <span className="font-medium">Reschedule Date: </span>
                            <span className={`text-red-500 font-semibold ${task.rescheduleStatus === 'rejected' && 'line-through'}`}>{moment(task.suggestedDate).format('DD-MMMM-YYYY')}</span>
                          </>
                        )}
                      </div>

                      <div>
                        <p><span className="font-medium">Project:</span> {task?.projectId.basicInfo.title}</p>
                        <p><span className="font-medium">Awareness Type:</span> {task?.awarenessType}</p>
                      </div>

                      <div>
                        <p><span className="font-medium">Beneficiaries Required:</span> {task.isBeneficiariesRequired ? 'Yes' : 'No'}</p>
                        <p><span className="font-medium">Number of Beneficiaries:</span> {task.numberOfBeneficiaries}</p>
                      </div>

                      <div>
                        <p><span className="font-medium">Assigned By:</span> {task.assignedBy.name} ({task.assignedBy.email})</p>
                        <p><span className="font-medium">Assigned To:</span> {task.assignedTo.name} ({task.assignedTo.email})</p>
                      </div>

                      <div>
                        <p className="font-medium">Helpers:</p>
                        <ul className="list-disc list-inside ml-4">
                          {task.assignedToHelper.map(helper => (
                            <li key={helper._id}>{helper.name} ({helper.email})</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p><span className="font-medium">SPOC:</span> {task.spocUser.name} ({task.spocUser.mobile})</p>
                        <p><span className="font-medium">Engagement:</span> {task.spocUser.natureOfEngagement}</p>
                      </div>

                      <div>
                        <p><span className="font-medium">Address:</span> {task.address}</p>
                        <p><span className="font-medium">ZIP Code:</span> {task.zipCode}</p>
                      </div>

                      <div>
                        <p><span className="font-medium">Start:</span> {moment(task.startDateWithTime).format('DD-MMMM-YYYY')} ({moment(task.startDateWithTime).format('hh:mm A')})</p>
                        <p><span className="font-medium">End:</span> {moment(task.endDateWithTime).format('DD-MMMM-YYYY')} ({moment(task.endDateWithTime).format('hh:mm A')})</p>
                      </div>

                      <div>
                        <p><span className="font-medium">Description:</span> {task.description}</p>
                      </div>
                    </CardContent>

                    {/* <div className="w-full px-4 pb-4">
                    {task.activityConducted === 'pending' && <Button className="w-full">Start</Button>}
                  </div> */}
                    <div className="px-4 pb-4 flex justify-end">
                      <TaskActions
                        taskId={task?._id}
                        isBeneficiaries={task?.isBeneficiariesRequired}
                        activityStatus={task?.activityConducted}
                        rescheduleStatus={task?.rescheduleStatus} />
                    </div>
                  </Card>
                ))}
            </div>

          </CardContent>
        </Card>
      </div >

      {/* Beneficiary Details Popup */}
      <Dialog open={popupOpen} onOpenChange={setPopupOpen}>
        <DialogContent>
          <DialogHeader className="mb-4 border-b pb-2">
            <DialogTitle>Beneficiary Details</DialogTitle>
          </DialogHeader>
          <ScrollArea className="h-[80vh] w-full">
            <DialogDescription>
              {beneficiaryData?.length === 0 ? (
                <p className="text-gray-500 text-center py-6">No data found.</p>
              ) : (
                <div className="space-y-6">
                  {beneficiaryData?.map((item, idx) => (
                    <div
                      key={item?.id || idx}
                      className="bg-white rounded-2xl shadow-md p-6 border border-gray-200"
                    >
                      {/* Header */}
                      <div className="flex justify-between items-center border-b pb-4 mb-4">
                        <h3 className="text-xl font-semibold text-gray-800">
                          {item?.fullName}
                        </h3>
                        <span
                          className={`px-3 py-1 text-sm rounded-full ${item?.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                            }`}
                        >
                          {item?.status}
                        </span>
                      </div>

                      {/* Content Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                        <p><span className="font-medium">DOB:</span> {moment(item.dob).format("DD-MMMM-YYYY")}</p>
                        <p><span className="font-medium">Gender:</span> {item?.gender}</p>
                        <p><span className="font-medium">Family Number:</span> {item?.familyNumber}</p>
                        <p><span className="font-medium">Category:</span> {item?.category}</p>
                        <p><span className="font-medium">Contact:</span> {item?.contact}</p>
                        <p><span className="font-medium">Identity Number:</span> {item?.identityNumber}</p>
                        <p><span className="font-medium">Address:</span> {item?.address}</p>
                        <p><span className="font-medium">Scheme Enrolled:</span> {item?.schemeEnrolled?.name}</p>
                      </div>

                      {/* Documents */}
                      <div className="mt-4">
                        <p className="font-medium">Compulsory Documents:</p>
                        <p className="text-sm text-gray-600">{item?.schemeEnrolled?.compulsoryDocument?.join(", ") || "None"}</p>
                        <p className="font-medium mt-2">Optional Documents:</p>
                        <p className="text-sm text-gray-600">{item?.schemeEnrolled?.optionalDocument?.join(", ") || "None"}</p>
                      </div>

                      {/* Footer */}
                      <div className="mt-6 border-t pt-4 text-sm text-gray-600 flex flex-col md:flex-row md:justify-between">
                        <p>
                          <span className="font-medium">Registered By:</span>{" "}
                          {item?.registeredBy?.name} ({item?.registeredBy?.email})
                        </p>
                        <p>
                          <span className="font-medium">Created At:</span>{" "}
                          {moment(item.createdAt).format("DD-MMMM-YYYY")}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </DialogDescription>

          </ScrollArea>
        </DialogContent>
      </Dialog>

    </>
  );
}
