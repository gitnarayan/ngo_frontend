/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useState } from "react";
import { EllipsisVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import DonarForm from "./DonarForm";
import { useRouter } from "next/navigation";
import Loader from "@/app/admin/projects/Loader";
import ProjectCardData from "./ProjectCardData";

export default function ProjectCard({ projectData, tab }: any) {
  const route = useRouter();

  const [isApprovalModalOpen, setApprovalModalOpen] = useState(false);
  const [projectId, setProjectId] = useState<string>("");
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    setData(projectData?.data?.projects?.results || []);
  }, [projectData]);

  const handelDonar = (id: string) => {
    setProjectId(id);
    setApprovalModalOpen(true);
  };

  const handelAddMilestone = (id: string) => {
    route.push(`/admin/projects/add-milestone?id=${id}`);
  };

  if (projectData?.isLoading) {
    return <Loader />;
  }

  return (
    <>
      {data?.length === 0 ? (
        <div className="h-[50vh] w-full flex justify-center items-center">
          <img src="/img/no-result.jpg" alt="no result" />
        </div>
      ) : (
        data?.map((value: any) => (
          <div key={value?._id} className="bg-gray-50 mt-2 relative">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="absolute right-3 top-3 rounded-full bg-muted hover:bg-primary/10 p-[6px] text-primary cursor-pointer">
                  <EllipsisVertical size={12} />
                  <span className="sr-only">Open menu</span>
                </div>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end">
                {tab === "pending" && (
                  <DropdownMenuItem onClick={() => route.push("/admin/add-projects")}>
                    Edit
                  </DropdownMenuItem>
                )}

                {tab === "pending" && (
                  <DropdownMenuItem onClick={() => handelDonar(value?._id)}>
                    Approved
                  </DropdownMenuItem>
                )}

                {tab === "active" && (
                  <DropdownMenuItem onClick={() => handelAddMilestone(value?._id)}>
                    Add Milestone
                  </DropdownMenuItem>
                )}

                {tab === "active" && (
                  <DropdownMenuItem
                    onClick={() => route.push(`/admin/project-assign/${value?._id}`)}
                  >
                    Assign Project
                  </DropdownMenuItem>
                )}

                {tab === "active" && (
                  <DropdownMenuItem>Completed Project</DropdownMenuItem>
                )}

                {tab === "active" && (
                  <DropdownMenuItem>Deactivate</DropdownMenuItem>
                )}

                {tab === "rejected" && (
                  <DropdownMenuItem>Activate</DropdownMenuItem>
                )}

                <DropdownMenuItem
                  onClick={() => route.push(`/admin/project-details/${value?._id}`)}
                >
                  View details
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <ProjectCardData data={value} />
          </div>
        ))
      )}

      <Dialog open={isApprovalModalOpen} onOpenChange={() => setApprovalModalOpen(false)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Project</DialogTitle>
          </DialogHeader>

          <DonarForm projectId={projectId} />
        </DialogContent>
      </Dialog>
    </>
  );
}