/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Plus, Search, UserPlus } from "lucide-react";
import ProjectCard from "./ProjectCard";
import { useDispatch, useSelector } from "react-redux";
import { getAllProject, setProjectTab } from "@/store/features/project-slice";
import { AppDispatch, RootState } from "@/store/store";
import { FilterType } from "@/types/project";
import { clearInstallmentData } from "@/store/features/milestone-slice";
import Link from "next/link";

export default function AllProjects() {
  const dispatch = useDispatch<AppDispatch>();

  const [allProjects, setAllProjects] = useState<any>([]);
  const [filter, setFilter] = useState<FilterType>({
    limit: null,
    page: null,
    total: null,
  });

  const allProject: any = useSelector((state: RootState) => state.projectSlice.allProject);
  const tab: any = useSelector((state: RootState) => state.projectSlice.projectTab);

  useEffect(() => {
    dispatch(clearInstallmentData());
    dispatch(getAllProject(filter))
  }, [filter, dispatch])

  useEffect(() => {
    console.log(allProject)
    // setAllProjects(allProject?.data?.projects?.results)
    setAllProjects(allProject)
  }, [allProject])

  const handelFilter = (value: string) => {
    dispatch(setProjectTab(value));
    if (value === 'all') {
      setFilter((prevFilter: FilterType) => {
        const { status, ...rest } = prevFilter;
        return rest;
      });
    } else {
      setFilter((prevFilter: FilterType) => ({ ...prevFilter, status: value as FilterType["status"] }));
    }
  };

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
            <p className="text-muted-foreground">
              Manage and monitor all Projects
            </p>
          </div>
          <Link href='/admin/add-projects'>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Project
            </Button>
          </Link>
        </div>

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex w-full max-w-sm items-center space-x-2">
            <Input
              type="search"
              placeholder="Search projects..."
              className="w-full"
            />
            <Button type="submit" size="icon" variant="ghost">
              <Search className="h-4 w-4" />
              <span className="sr-only">Search</span>
            </Button>
          </div>
        </div>

        <Tabs defaultValue={tab} onValueChange={handelFilter}>
          <TabsList className="mb-2">
            <TabsTrigger value="all">All List</TabsTrigger>
            <TabsTrigger value="pending">Pending List</TabsTrigger>
            <TabsTrigger value="active">Active Projects</TabsTrigger>
            <TabsTrigger value="completed">Completed Projects</TabsTrigger>
            <TabsTrigger value="rejected">Rejected Projects</TabsTrigger>
          </TabsList>
          <TabsContent value="all" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              <ProjectCard projectData={allProjects} tab='all' />
            </div>
          </TabsContent>
          <TabsContent value="pending" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              <ProjectCard projectData={allProjects} tab='pending' />
            </div>
          </TabsContent>
          <TabsContent value="active" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              <ProjectCard projectData={allProjects} tab='active' />
            </div>
          </TabsContent>
          <TabsContent value="completed" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              <ProjectCard projectData={allProjects} tab='completed' />
            </div>
          </TabsContent>
          <TabsContent value="rejected" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <ProjectCard projectData={allProjects} tab='rejected' />
            </div>
          </TabsContent>
        </Tabs>
      </div >
    </>
  );
}


