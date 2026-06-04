"use client";

import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ClipboardList, CheckCircle2, Clock } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getDalyTask } from "@/store/employee/employee-slice"
import { Badge } from "@/components/ui/badge";
import TaskDateTable from "@/components/Common/TaskDateTable";
import TaskActions from "../Tasks/TaskActions"
import moment from 'moment';
import { getDocumentList } from "@/store/employee/employeeTask-slice";
import { Progress } from "@/components/ui/progress";

export default function EmployeeDashboard() {
  const dispatch = useDispatch();
  const [ monthlyTask, setMonthlyTask ] = useState([])
  const [ todayTask, setTodayTask ] = useState([])


  const dalyTask = useSelector((state) => state.employeeSlice.dalyTask)

  const groupedTasks = dalyTask?.data?.groupedTasks || [];

  const today = moment().format("YYYY-MM-DD");

  useEffect(() => {
    const taskMap = groupedTasks.reduce((acc, group) => {
      acc[ group._id ] = group.tasks;
      return acc;
    }, {});
    setMonthlyTask(taskMap)
    const todayTasks = taskMap[ today ] || [];
    setTodayTask(todayTasks)

    // console.log(taskMap);
  }, [ dalyTask ])

  useEffect(() => {
    dispatch(getDalyTask());
    dispatch(getDocumentList());
  }, [ dispatch ])

  const projects = [
    {
      id: 1,
      name: "Website Redesign",
      progress: 75,
      deadline: "May 15, 2025",
      status: "In Progress",
    },
    {
      id: 2,
      name: "Mobile App Development",
      progress: 45,
      deadline: "June 30, 2025",
      status: "In Progress",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My Projects</CardTitle>
            <ClipboardList className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projects.length}</div>
            <p className="text-xs text-muted-foreground">
              All currently active
            </p>
          </CardContent>
        </Card>

        {/* <div className="flex items-center gap-2">
          <Progress value={projects.progress} className="w-[80px] h-3" />
          <span className="text-xs">{projects.progress}%</span>
        </div> */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Completed Tasks
            </CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Upcoming Deadlines
            </CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-muted-foreground">In the next 30 days</p>
          </CardContent>
        </Card>
      </div>

      <Card className="p-4 my-10 h-[350px]">
        <TaskDateTable monthlyTask={monthlyTask} />
      </Card>
    </div >
  );
}
