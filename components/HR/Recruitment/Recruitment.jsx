"use client";

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MoreHorizontal, PlusCircle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// 🔥 Redux slice actions
import { createJob, getJobs, updateJob, updateJobStatus } from "@/store/hr/job-slice";
import { useRouter } from "next/navigation";

export default function Recruitment() {
  const dispatch = useDispatch();
  const router = useRouter();

  // Redux state
  const { jobs, isLoading } = useSelector((state) => state.job);

  console.log("hy", jobs)
  // Local form state
  const [newJob, setNewJob] = useState({
    title: "",
    department: "",
    description: "",
  });

  // Edit state
  const [editingJob, setEditingJob] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // 🔁 Page load → get jobs
  useEffect(() => {
    dispatch(getJobs());
  }, [dispatch]);

  // ➕ Create or update job
  const handleSubmit = () => {
   if (editingJob) {
  dispatch(updateJob({ id: editingJob.id, payload: newJob })).then(() => {
    dispatch(getJobs());   // 👈 YAHI LIKHNA HAI
    setIsDialogOpen(false);
    setEditingJob(null);
    setNewJob({
      title: "",
      department: "",
      description: "",
    });
  });
}else {
      dispatch(createJob(newJob)).then(() => {
        setIsDialogOpen(false);
        setNewJob({
          title: "",
          department: "",
          description: "",
        });
        dispatch(getJobs());
      });
    }
  };

  // 🔄 Update job status
  const handleUpdateJobStatus = (id, status) => {
    dispatch(updateJobStatus({ id, status })).then(() => {
      dispatch(getJobs()); // 👈 refresh list
    });
  };


  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Recruitment</h2>
          <p className="text-muted-foreground">
            Manage job postings and applications for your organization.
          </p>
        </div>

        {/* Create Job Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <Button
            onClick={() => {
              setEditingJob(null);
              setNewJob({
                title: "",
                department: "",
                description: "",
              });
              setIsDialogOpen(true);
            }}
          >
            <PlusCircle className="mr-2 h-4 w-4" /> Create New Posting
          </Button>

          <DialogContent className="sm:max-w-[625px]">
            <DialogHeader>
              <DialogTitle>
                {editingJob ? "Update Job Posting" : "Create New Job Posting"}
              </DialogTitle>
              <DialogDescription>
                {editingJob
                  ? "Update the details below to modify the job opening."
                  : "Fill in the details below to create a new job opening."}
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right">Job Title</Label>
                <Input
                  className="col-span-3"
                  value={newJob.title}
                  onChange={(e) =>
                    setNewJob({ ...newJob, title: e.target.value })
                  }
                  placeholder="Senior Frontend Developer"
                />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right">Department</Label>
                <Input
                  className="col-span-3"
                  value={newJob.department}
                  onChange={(e) =>
                    setNewJob({ ...newJob, department: e.target.value })
                  }
                  placeholder="Technology"
                />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right">Description</Label>
                <Textarea
                  className="col-span-3"
                  value={newJob.description}
                  onChange={(e) =>
                    setNewJob({ ...newJob, description: e.target.value })
                  }
                  placeholder="Job description..."
                />
              </div>
            </div>

            <DialogFooter>
              <Button variant="secondary" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSubmit}>
                {editingJob ? "Update Posting" : "Create Posting"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Job List */}
      <Card>
        <CardHeader>
          <CardTitle>Job Postings</CardTitle>
          <CardDescription>
            List of all job openings.
          </CardDescription>
        </CardHeader>

        <CardContent>
          {isLoading ? (
            <p className="text-sm text-muted-foreground">Loading jobs...</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Job Title</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {jobs.map((job) => (
                  <TableRow key={job.id}>
                    <TableCell className="font-medium">
                      {job.title}
                    </TableCell>
                    <TableCell>{job.department}</TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${job.status === "open"
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-800"
                          }`}
                      >
                        {job.status === "open" ? "Open" : "Closed"}
                      </span>
                    </TableCell>

                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => router.push(`/hr/recruitment/view-candidates/${job.id}`)}
                          >
                            View Candidates
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => {
                              setEditingJob(job);
                              setNewJob({
                                title: job.title,
                                department: job.department,
                                description: job.description || "",
                              });
                              setIsDialogOpen(true);
                            }}
                          >
                            Edit Posting
                          </DropdownMenuItem>

                          {job.status === "open" ? (
                            <DropdownMenuItem
                              className="text-red-600"
                              onClick={() => handleUpdateJobStatus(job.id, "close")}
                            >
                              Close Posting
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem
                              className="text-green-600"
                              onClick={() => handleUpdateJobStatus(job.id, "open")}
                            >
                              Open Posting
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>

        <CardFooter>
          <div className="text-xs text-muted-foreground">
            Showing <strong>{jobs.length}</strong> job postings.
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}

