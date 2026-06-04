import {
  LayoutDashboard,
  Users,
  Settings,
  BarChart3,
  FileText,
  Calendar,
  ClipboardList,
  Building2,
  FolderKanban,
  Briefcase,
  PlusCircleIcon,
  UserPlus,
  Bell,
  ChartNoAxesGantt,
  TextSearch,
  MessageSquare,
  CalendarCheck,
  CreditCard,
  Wallet,
  GraduationCap
} from "lucide-react";



export const roleBasedOptions = {
  admin: [
    { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    // { name: "Employees", href: "/admin/team", icon: Users },
    { name: "All Users", href: "/admin/all-users", icon: Users },
    // { name: "Create Role", href: "/admin/create-role", icon: UserPlus, },
    // { name: "Recruitment", href: "/admin/recruitment", icon: Building2 },
    // { name: "Add Projects", href: "/admin/add-projects", icon: PlusCircleIcon, },
    { name: "All Projects", href: "/admin/projects", icon: FolderKanban },
    { name: 'Add Product', href: '/admin/add-product', icon: ChartNoAxesGantt },
    { name: "analytics", href: "/admin/analytics", icon: FileText },
    { name: "Alerts", href: "/admin/alerts", icon: Bell },

  ],
  finance: [
    { name: "Dashboard", href: "/finance/dashboard", icon: LayoutDashboard },
    { name: "Employees", href: "/finance/team", icon: Users },
    { name: "Recruitment", href: "/finance/projects", icon: Building2 },
    { name: "Reports", href: "/finance/analytics", icon: FileText },
    { name: "Settings", href: "/finance/settings", icon: Settings },
  ],
  coordinator: [
    { name: "Dashboard", href: "/coordinator/dashboard", icon: LayoutDashboard },
    { name: "Assigned Project", href: "/coordinator/assigned-project", icon: Users },
    // { name: "Create Form", href: "/coordinator/create-form", icon: FileText },
    { name: "Survey", href: "/coordinator/survey", icon: TextSearch },
    { name: "Notification", href: "/coordinator/notification", icon: Bell },
    { name: "Settings", href: "/finance/settings", icon: Settings },
  ],
  hr: [
    { name: "Dashboard", href: "/hr/dashboard", icon: LayoutDashboard },
    { name: "Attendance", href: "/hr/attendance", icon: Calendar },
    { name: "Employees", href: "/hr/employees", icon: Users },
    { name: "Recruitment", href: "/hr/recruitment", icon: Building2 },
    { name: "Leaves", href: "/hr/leaves", icon: Calendar, },
    { name: "Salary", href: "/hr/salary", icon: CreditCard },
     { name: "Expense", href: "/hr/expense", icon: Wallet },
    { name: "Training", href: "/hr/training", icon: GraduationCap },

    { name: "Reports", href: "/hr/reports", icon: FileText },
    { name: "Settings", href: "/hr/settings", icon: Settings },
  ],
  projectManager: [
    { name: "Dashboard", href: "/project-manager/dashboard", icon: LayoutDashboard },
    { name: "Team", href: "/project-manager/team", icon: Users },
    { name: "Projects", href: "/project-manager/projects", icon: Briefcase },
    { name: "Analytics", href: "/project-manager/analytics", icon: BarChart3 },
    { name: "Settings", href: "/project-manager/settings", icon: Settings },
  ],
  employee: [
    { name: "Dashboard", href: "/employee/dashboard", icon: LayoutDashboard },
    { name: "Tasks", href: "/employee/tasks", icon: ClipboardList },
    { name: "Calendar", href: "/employee/calendar", icon: Calendar },
    { name: "Settings", href: "/employee/settings", icon: Settings },
  ],
};
