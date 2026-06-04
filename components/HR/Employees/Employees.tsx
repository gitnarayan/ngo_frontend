"use client";

import React, { useEffect, useState } from "react";
import { RootState, AppDispatch } from "@/store/store";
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

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { useDispatch, useSelector } from "react-redux";

import {
  getUsers,
  setUserFilter,
  getUserById,
  deleteEmployee,
} from "@/store/features/users-slice";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import CreateRole from "../../Admin/CreateRole/CreateRole";
import { Pagination } from "antd";
import { ScrollArea } from "@/components/ui/scroll-area";

/* ================= TYPES ================= */
type FilterType = {
  email: string;
  sortBy: string;
  limit: number;
  page: number;
  role: string;
};

export default function Employees() {
  const dispatch = useDispatch<AppDispatch>();

  const [users, setUsers] = useState<any[]>([]);
  const [editUserId, setEditUserId] = useState<string | null>(null);

  const userList = useSelector((state: RootState) => state.userSlice.users as any);
  const selectedUser = useSelector((state: RootState) => state.userSlice.selectedUser);

  const [filter, setFilter] = useState<FilterType>({
    email: "",
    sortBy: "",
    limit: 10,
    page: 1,
    role: "employee",
  });

  /* ================= FETCH USERS ================= */
  useEffect(() => {
    dispatch(setUserFilter(filter));

    // FIX: thunk typing issue
    dispatch(getUsers(filter as any));
  }, [filter, dispatch]);

  /* ================= SET USERS ================= */
  useEffect(() => {
    setUsers(userList?.data?.results ?? []);
  }, [userList]);

  /* ================= HANDLERS ================= */
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilter((prev) => ({
      ...prev,
      email: e.target.value,
      page: 1,
    }));
  };

  const handlePageChange = (page: number, pageSize?: number) => {
    setFilter((prev) => ({
      ...prev,
      page,
      limit: pageSize || prev.limit,
    }));
  };

  const handleShowSizeChange = (_: number, size: number) => {
    setFilter((prev) => ({
      ...prev,
      page: 1,
      limit: size,
    }));
  };

  const handleDelete = (id: string) => {
    if (!confirm("Are you sure you want to delete this employee?")) return;

    // FIX: thunk typing issue
    dispatch(deleteEmployee(id as any))
      .unwrap()
      .then(() => {
        dispatch(getUsers(filter as any));
      })
      .catch(() => {
        alert("Failed to delete employee");
      });
  };

  /* ================= UI ================= */
  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Employees</h1>
          <p className="text-muted-foreground">
            Manage employees in the system
          </p>
        </div>

        <Dialog>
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
  defaultRole="employee"
  onSuccess={() => {}}
/>
            </ScrollArea>
          </DialogContent>
        </Dialog>
      </div>

      {/* TABLE */}
      <Card>
        <CardContent className="mt-6">

          {/* SEARCH */}
          <div className="flex justify-end">
            <div className="flex w-full max-w-sm items-center space-x-2">
              <Input
                type="search"
                placeholder="Search users by email"
                value={filter.email}
                onChange={handleSearchChange}
              />
              <Button size="icon" variant="ghost">
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* TABLE */}
          <div className="mt-6 border">
            <Table>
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
                {users.map((user: any) => (
                  <TableRow key={user._id}>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.role}</TableCell>
                    <TableCell>
                      {user.state} <br /> ({user.district})
                    </TableCell>
                    <TableCell>
                      <span className="border px-2 py-1 rounded">
                        {user.svitechId}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          user.active
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {user.active ? "Active" : "Inactive"}
                      </span>
                    </TableCell>

                    {/* ACTIONS */}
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
                            className="text-red-600"
                            onClick={() => handleDelete(user._id)}
                          >
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>

        {/* EDIT DIALOG */}
        <Dialog open={!!editUserId} onOpenChange={() => setEditUserId(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Employee</DialogTitle>
            </DialogHeader>

            <ScrollArea className="h-[80vh] w-full">
              {selectedUser?.data ? (
              <CreateRole
  isEdit={true}
  editData={selectedUser?.data || null}
  defaultRole=""
  onSuccess={() => {
    setEditUserId(null);
    dispatch(getUsers(filter as any));
  }}
/>
              ) : (
                <p>Loading...</p>
              )}
            </ScrollArea>
          </DialogContent>
        </Dialog>

        {/* PAGINATION */}
        <div className="flex justify-center py-4">
          <Pagination
            total={userList?.data?.totalResults || 0}
            current={filter.page}
            pageSize={filter.limit}
            showSizeChanger
            onChange={handlePageChange}
            onShowSizeChange={handleShowSizeChange}
          />
        </div>
      </Card>
    </div>
  );
}