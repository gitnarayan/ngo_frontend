"use client";

import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MoreHorizontal, Search, UserPlus } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, } from "@/components/ui/table";
import { useDispatch, useSelector } from "react-redux";
import { getUsers, setUserFilter, getUserById, deleteEmployee } from "@/store/features/users-slice";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import CreateRole from "../CreateRole/CreateRole";
import { Pagination } from 'antd';
import { ScrollArea } from "@/components/ui/scroll-area";

export default function AllUsers() {
  const dispatch = useDispatch()
  const [activeTab, setActiveTab] = useState("all");
  const [users, setUsers] = useState([]);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editUserId, setEditUserId] = useState(null);


  const userList = useSelector((state) => state.userSlice.users);
  const selectedUser = useSelector(
    (state) => state.userSlice.selectedUser
  );

  // const allProject = useSelector((state) => state.projectSlice.allProject);

  const [filter, setFilter] = useState({
    email: "",
    sortBy: "",
    limit: 10,
    page: 1,
    role: "",
  });

  useEffect(() => {
    setFilter((prev) => ({
      ...prev,
      role: activeTab === "all" ? "" : activeTab,
      page: 1, // Reset to first page when tab changes
    }));
  }, [activeTab]);


  useEffect(() => {
    console.log("filter - ", filter);
    dispatch(setUserFilter(filter));
    dispatch(getUsers(filter));
  }, [filter, dispatch]);

  useEffect(() => {
    console.log(userList);
    setUsers(userList?.data?.results);
  }, [userList])

  const handleSearchChange = (e) => {
    setFilter((prev) => ({
      ...prev,
      email: e.target.value,
      page: 1, // reset to first page on search
    }));
  };

  // Pagination handlers
  const handlePageChange = (page, pageSize) => {
    setFilter((prev) => ({
      ...prev,
      page,
      limit: pageSize,
    }));
  };

  const handleShowSizeChange = (current, size) => {
    setFilter((prev) => ({
      ...prev,
      page: 1,
      limit: size,
    }));
  };


  const handleDelete = (id) => {
  if (!confirm("Are you sure you want to delete this employee?")) return;

  dispatch(deleteEmployee(id))
    .unwrap()
    .then(() => {
      // optional: page refresh agar chaho
      dispatch(getUsers(filter));
    })
    .catch(() => {
      alert("Failed to delete employee");
    });
};

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Employee Management</h1>
          <p className="text-muted-foreground">
            Manage Employee and their roles in the system
          </p>
        </div>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button>
              <UserPlus className="mr-2 h-4 w-4" />
              Create Employee
            </Button>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Employee</DialogTitle>
            </DialogHeader>

            <ScrollArea className="h-[80vh] w-full">
              <CreateRole
                onSuccess={() => setIsCreateOpen(false)}
              />
            </ScrollArea>
          </DialogContent>
        </Dialog>

      </div>

      <Card>
        <CardContent>
          <Tabs
            defaultValue="all"
            className="w-full mt-2"
            value={activeTab}
            onValueChange={setActiveTab}
          >
            <div className="flex lg:flex-row flex-col-reverse lg:justify-between lg:items-center mt-3 gap-4">
              <TabsList className="w-full">
                <TabsTrigger className="w-full" value="all">All Users</TabsTrigger>
                <TabsTrigger className="w-full" value="projectManager">Project Managers</TabsTrigger>
                <TabsTrigger className="w-full" value="hr">HR</TabsTrigger>
                <TabsTrigger className="w-full" value="finance">Finance</TabsTrigger>
                <TabsTrigger className="w-full" value="employee">Employees</TabsTrigger>
              </TabsList>
              <div className="flex w-full lg:max-w-sm items-center space-x-2">
                <Input
                  type="search"
                  placeholder="Search users by email"
                  className="w-full"
                  value={filter.email}
                  onChange={handleSearchChange}
                />
                <Button type="submit" size="icon" variant="ghost">
                  <Search className="h-4 w-4" />
                  <span className="sr-only">Search</span>
                </Button>
              </div>
            </div>
            <TabsContent value={activeTab} className="mt-6 border">
              <Table className="overflow-auto">
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Svitech Id</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users?.map((user) => (
                    <TableRow key={user?.id}>
                      <TableCell className="font-medium">{user?.name}</TableCell>
                      <TableCell>{user?.email}</TableCell>
                      <TableCell>{user?.role}</TableCell>
                      <TableCell>{user?.state} <br /> ({user?.district})</TableCell>
                      <TableCell><span className="border px-2 py-1 rounded">{user?.svitechId}</span></TableCell>
                      <TableCell>
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${user?.active ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
                        >
                          {user?.active ? 'Active' : 'Inactive'}
                        </span>
                        {/* <Badge variant={user?.status === "Active" ? "active" : user?.status === "Inactive" ? "destructive" : "secondary"}>
													{user?.status}
												</Badge> */}
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem
                              onClick={() => {
                                setEditUserId(user._id);
                                dispatch(getUserById(user._id));
                              }}
                            >
                              Edit
                            </DropdownMenuItem>

                           <DropdownMenuItem
  className="text-red-600 focus:text-red-600"
  onClick={() => handleDelete(user._id)}
>
  Delete
</DropdownMenuItem>
                            <DropdownMenuItem>Inactive</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
          </Tabs>
        </CardContent>


        <Dialog open={!!editUserId} onOpenChange={() => setEditUserId(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Employee</DialogTitle>
            </DialogHeader>

            <ScrollArea className="h-[80vh] w-full">
              {selectedUser?.isLoading ? (
                <p>Loading...</p>
              ) : selectedUser?.data ? (
                <CreateRole
                  isEdit
                  editData={selectedUser.data}
                  onSuccess={() => {
                    setEditUserId(null);
                    dispatch(getUsers(filter));
                  }}
                />
              ) : (
                <p className="text-red-500">Failed to load user data</p>
              )}

            </ScrollArea>
          </DialogContent>
        </Dialog>

        {/* Pagination below table */}
        <div className="flex justify-center py-4">
          <Pagination
            total={userList?.data?.totalResults || 0}
            current={filter.page}
            pageSize={filter.limit}
            showSizeChanger
            showQuickJumper
            showTotal={total => `Total ${total} items`}
            onChange={handlePageChange}
            onShowSizeChange={handleShowSizeChange}
          />
        </div>

      </Card>
    </div >
  );
}
