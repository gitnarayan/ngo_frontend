"use client";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { getAllEmployeesAttendance, getDailySummary, getAttendanceStatistics, setFilters } from "@/store/hr/attendance-slice";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Users, AlertCircle, CheckCircle, XCircle, Download, Search, Filter, Loader2 } from "lucide-react";

export default function AttendancePage() {
  const dispatch = useDispatch<AppDispatch>();
  const { allEmployees, dailySummary, statistics } = useSelector((state: RootState) => state.attendance);

  const isLoading = dailySummary.isLoading || statistics.isLoading || allEmployees.isLoading;

  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth().toString());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString());
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const months = [
    { value: "1", label: "January" }, { value: "2", label: "February" },
    { value: "3", label: "March" }, { value: "4", label: "April" },
    { value: "5", label: "May" }, { value: "6", label: "June" },
    { value: "7", label: "July" }, { value: "8", label: "August" },
    { value: "9", label: "September" }, { value: "10", label: "October" },
    { value: "11", label: "November" }, { value: "12", label: "December" }
  ];

  const years = [2023, 2024, 2025, 2026];

  // Fetch data on mount and when filters change
  useEffect(() => {
    dispatch(getDailySummary({ date: selectedDate }));
    dispatch(getAttendanceStatistics({ month: selectedMonth, year: selectedYear }));
    dispatch(getAllEmployeesAttendance({ page: currentPage, limit: itemsPerPage, date: selectedDate, status: statusFilter !== "all" ? statusFilter : undefined }));
  }, [dispatch, selectedDate, selectedMonth, selectedYear, currentPage, statusFilter]);

  // Handle filter changes
  const handleApplyFilters = () => {
    dispatch(setFilters({ date: selectedDate, month: selectedMonth, year: selectedYear, status: statusFilter, search: searchQuery }));
    setCurrentPage(1);
    dispatch(getAllEmployeesAttendance({ page: 1, limit: itemsPerPage, date: selectedDate, status: statusFilter !== "all" ? statusFilter : undefined }));
  };

  const handleResetFilters = () => {
    const defaultDate = new Date().toISOString().split('T')[0];
    const defaultMonth = new Date().getMonth().toString();
    const defaultYear = new Date().getFullYear().toString();
    setSelectedDate(defaultDate);
    setSelectedMonth(defaultMonth);
    setSelectedYear(defaultYear);
    setStatusFilter("all");
    setSearchQuery("");
    dispatch(setFilters({ date: defaultDate, month: defaultMonth, year: defaultYear, status: "all", search: "" }));
    setCurrentPage(1);
    dispatch(getAllEmployeesAttendance({ page: 1, limit: itemsPerPage, date: defaultDate }));
  };

  const getStatusBadge = (status: string) => {
    switch (status?.toLowerCase()) {
      case "on time":
        return <Badge className="bg-green-500"><CheckCircle className="w-3 h-3 mr-1" /> On Time</Badge>;
      case "late":
        return <Badge className="bg-orange-500"><Clock className="w-3 h-3 mr-1" /> Late</Badge>;
      case "absent":
        return <Badge className="bg-red-500"><XCircle className="w-3 h-3 mr-1" /> Absent</Badge>;
      case "early exit":
        return <Badge className="bg-yellow-500"><AlertCircle className="w-3 h-3 mr-1" /> Early Exit</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  // Filter employees locally based on search
  const employees = (allEmployees as any)?.data?.data || [];
  const filteredEmployees = employees.filter((emp: any) => {
    const matchesSearch = searchQuery === "" ||
      emp.firstName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.lastName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.email?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const pagination = allEmployees.pagination;
  const totalPages = pagination ? Math.ceil(pagination.total / pagination.limit) : 1;

  // Get statistics data
  const statsData = statistics.data?.statistics;
  const summaryData = dailySummary.data?.summary;

  const formatTime = (dateString: string) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">HR Attendance Management</h1>
        <p className="text-muted-foreground">HR &gt; Attendance</p>
        <p className="text-sm text-gray-500 mt-1">Current Date: {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>

      {/* Summary Cards - Daily Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Present</CardTitle>
            <Users className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
              <div className="text-2xl font-bold text-green-600">{summaryData?.present || 0}</div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Absent</CardTitle>
            <XCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
              <div className="text-2xl font-bold text-red-600">{summaryData?.absent || 0}</div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Late Arrivals</CardTitle>
            <Clock className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
              <div className="text-2xl font-bold text-orange-600">{summaryData?.late || 0}</div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Not Checked Out</CardTitle>
            <AlertCircle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
              <div className="text-2xl font-bold text-yellow-600">{summaryData?.notCheckedOut || 0}</div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Statistics Section - Monthly Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Attendance Overview</CardTitle>
          <CardDescription>Monthly statistics for {months.find(m => m.value === selectedMonth)?.label} {selectedYear}</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Month & Year Filters - For Overview */}
          <div className="flex flex-wrap gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
            <div>
              <label className="text-sm font-medium mb-1 block">Month</label>
              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Select month" />
                </SelectTrigger>
                <SelectContent>
                  {months.map((month) => (
                    <SelectItem key={month.value} value={month.value}>{month.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Year</label>
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="w-[100px]">
                  <SelectValue placeholder="Select year" />
                </SelectTrigger>
                <SelectContent>
                  {years.map((year) => (
                    <SelectItem key={year} value={year.toString()}>{year}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {/* <div className="flex items-end">
              <Button onClick={handleApplyFilters} disabled={isLoading}>
                <Filter className="w-4 h-4 mr-1" /> Apply
              </Button>
            </div> */}
          </div>
          
          {/* Statistics Grid */}
          <div className="grid grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gray-100 rounded-lg">
              <div className="text-2xl font-bold">{statsData?.totalEmployees || 0}</div>
              <div className="text-sm text-gray-500">Total Employees</div>
            </div>
            <div className="text-center p-4 bg-green-100 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{statsData?.present || 0}</div>
              <div className="text-sm text-gray-500">Present Days</div>
            </div>
            <div className="text-center p-4 bg-red-100 rounded-lg">
              <div className="text-2xl font-bold text-red-600">{statsData?.absent || 0}</div>
              <div className="text-sm text-gray-500">Absent Days</div>
            </div>
            <div className="text-center p-4 bg-blue-100 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{statsData?.attendancePercentage || 0}%</div>
              <div className="text-sm text-gray-500">Attendance %</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Attendance Table - With Filters Inside */}
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <CardTitle>Attendance Records</CardTitle>
              <CardDescription>Employee attendance list</CardDescription>
            </div>
            <Button variant="outline" disabled={isLoading}><Download className="w-4 h-4 mr-1" /> Export</Button>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filters - Status, Search & Date */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
            <div>
              <label className="text-sm font-medium mb-1 block">Date</label>
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Status</label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="On Time">On Time</SelectItem>
                  <SelectItem value="Late">Late</SelectItem>
                  <SelectItem value="Absent">Absent</SelectItem>
                  <SelectItem value="Early Exit">Early Exit</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Search</label>
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
                <Input
                  placeholder="Search employee..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
            {/* <div className="flex items-end gap-2">
              <Button className="flex-1" onClick={handleApplyFilters} disabled={isLoading}>
                <Filter className="w-4 h-4 mr-1" /> Filter
              </Button>
              <Button variant="outline" className="flex-1" onClick={handleResetFilters} disabled={isLoading}>
                Reset
              </Button>
            </div> */}
          </div>

          {/* Table */}
          {isLoading ? (
            <div className="flex justify-center items-center py-8">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[20%]">Employee Name</TableHead>
                  <TableHead className="w-[20%]">Email</TableHead>
                  <TableHead className="w-[12%]">Date</TableHead>
                  <TableHead className="w-[12%]">Check In</TableHead>
                  <TableHead className="w-[12%]">Check Out</TableHead>
                  <TableHead className="w-[10%]">Status</TableHead>
                  <TableHead className="w-[5%]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEmployees.length > 0 ? (
                  filteredEmployees.map((employee: any) => (
                    <TableRow key={employee._id}>
                      <TableCell className="font-medium">{employee.employeeId?.name || "-"}</TableCell>
                      <TableCell>{employee.employeeId?.email || "-"}</TableCell>
                      <TableCell>
                        {employee.date
                          ? new Date(employee.date).toLocaleDateString("en-IN")
                          : "-"}
                      </TableCell>
                      <TableCell>{formatTime(employee.checkInTime)}</TableCell>
                      <TableCell>{formatTime(employee.checkOutTime)}</TableCell>
                      <TableCell>{getStatusBadge(employee.status)}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" onClick={() => setSelectedEmployee(employee)}>
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8">
                      No attendance records found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}

          {/* Pagination */}
          <div className="flex items-center justify-between mt-4">
            <div className="text-sm text-gray-500">
              Showing {filteredEmployees.length} of {pagination?.total || 0} records
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1 || isLoading}>
                Previous
              </Button>
              <span className="text-sm">Page {currentPage} of {totalPages}</span>
              <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages || isLoading}>
                Next
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Employee Details Modal */}
      {selectedEmployee && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setSelectedEmployee(null)}>
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4" onClick={e => e.stopPropagation()}>
            <h2 className="text-xl font-bold mb-4">Employee Details</h2>
            <div className="space-y-3">
              <div><strong>Name:</strong> {selectedEmployee.employeeId?.name || "-"}</div>
              <div><strong>Email:</strong> {selectedEmployee.employeeId?.email || "-"}</div>
              <div className="border-t pt-3 mt-3">
                <strong>Recent Attendance:</strong>
                <div className="mt-2 space-y-1 text-sm">
                  <div>• 2024-01-15 - On Time (09:30)</div>
                  <div>• 2024-01-14 - Late (10:45)</div>
                  <div>• 2024-01-13 - On Time (09:15)</div>
                  <div>• 2024-01-12 - Absent</div>
                  <div>• 2024-01-11 - On Time (09:00)</div>
                </div>
              </div>
            </div>
            <Button className="mt-4 w-full" onClick={() => setSelectedEmployee(null)}>Close</Button>
          </div>
        </div>
      )}
    </div>
  );
}
