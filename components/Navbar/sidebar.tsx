"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { cn } from "@/lib/utils";

import {
  LogOut,
  User,
  ChevronLeft,
  ChevronRight,
  Menu,
} from "lucide-react";

import {
  Button
} from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

import { SidebarProps } from "@/types/types";
import { roleBasedOptions } from "./sidebarRoles";
export type UserRole = keyof typeof import("@/components/Navbar/sidebarRoles").roleBasedOptions;

export function Sidebar({ role, isCollapsed, setIsCollapsed }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  // const [isCollapsed, setIsCollapsed] = useState(collapsed || false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // const navItems = roleBasedOptions[role] || [];
  const navItems = roleBasedOptions[role as keyof typeof roleBasedOptions] || [];

  // console.log("navItems: ", navItems);


  const handleLogout = () => {
    Object.keys(Cookies.get()).forEach((key) => Cookies.remove(key));
    router.push("/auth/login");
  };

  const showProfileDetails = () => {
    router.push("/setting/user-details");
  }

  const SidebarContent = () => (
    <>
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        {!isCollapsed && (
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">N</span>
            </div>
            <span className="text-xl font-bold bg-gray-600 bg-clip-text text-transparent">
              NGO
            </span>
          </Link>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2"
        >
          {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      <ScrollArea className="h-screen mb-14">
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  isActive
                    ? "bg-purple-100 text-purple-700"
                    : "text-gray-600 hover:bg-gray-100"
                )}
              >
                <Icon className="h-5 w-5" />
                {!isCollapsed && (
                  <>
                    <span>{item.name}</span>
                    {/* {item?.badge && (
                      <Badge variant="secondary" className="ml-auto">
                        {item?.badge}
                      </Badge>
                    )} */}
                  </>
                )}
              </Link>
            );
          })}
        </nav>
      </ScrollArea>

      <div className="absolute bottom-0 right-0 z-10 py-2 px-4 w-full border-t border-gray-200">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="secondary"
              className={cn("w-full justify-start", isCollapsed && "justify-center")}
            >
              <User className="h-5 w-5" />
              {!isCollapsed && <span className="ml-3">Settings</span>}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={showProfileDetails}
              className="py-2 hover:bg-gray-100 mt-1 cursor-pointer"
            >
              Profile Details
            </DropdownMenuItem>

            <DropdownMenuItem
              onClick={handleLogout}
              className="py-2 bg-red-100 hover:!bg-red-200 mt-1 cursor-pointer"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </DropdownMenuItem>

          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div
        className={cn(
          "relative hidden md:flex md:flex-col md:fixed md:inset-y-0 bg-white border-r border-gray-200 transition-all duration-300",
          isCollapsed ? "md:w-20" : "md:w-64"
        )}
      >
        {SidebarContent()}
      </div>

      {/* Mobile Header */}
      <div className="md:hidden bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">N</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              NGO Admin
            </span>
          </Link>
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0">
              <div className="h-full flex flex-col justify-between">
                <div className="p-4">{SidebarContent()}</div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </>
  );
}
