"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "../lib/utils";
import {
  LayoutDashboard,
  Bell,
  Zap,
  FileText,
  LogOut,
  Menu,
  ChevronLeft
} from "lucide-react";
import { Button } from "./ui/Button";

interface SidebarProps {
  isOpen: boolean;
  toggle: () => void;
}

export default function Sidebar({ isOpen, toggle }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("demo-token");
    router.push("/login");
  };

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "All Alarms", href: "/alarms", icon: Bell },
    { name: "Power Alarms", href: "/power-alarms", icon: Zap },
    { name: "Reports", href: "/report", icon: FileText },
  ];

  return (
    <aside
      className={cn(
        "bg-white border-r border-gray-200 h-screen transition-all duration-300 flex flex-col fixed left-0 top-0 z-50",
        isOpen ? "w-64" : "w-16"
      )}
    >
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-100">
        <div className={cn("font-bold text-xl text-safaricom transition-opacity duration-300", !isOpen && "opacity-0 hidden")}>
          NCE Viewer
        </div>
        <Button variant="ghost" size="icon" onClick={toggle} className="text-gray-500 hover:text-safaricom">
          {isOpen ? <ChevronLeft size={20} /> : <Menu size={20} />}
        </Button>
      </div>

      <nav className="flex-1 py-6 space-y-2 px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-md transition-colors",
                isActive
                  ? "bg-safaricom/10 text-safaricom"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              )}
            >
              <item.icon size={20} />
              <span className={cn("transition-opacity duration-300 whitespace-nowrap", !isOpen && "opacity-0 w-0 overflow-hidden")}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-100">
        <button
          onClick={handleLogout}
          className={cn(
            "flex items-center gap-3 w-full px-3 py-2 rounded-md transition-colors text-red-500 hover:bg-red-50",
            !isOpen && "justify-center"
          )}
        >
          <LogOut size={20} />
          <span className={cn("transition-opacity duration-300 whitespace-nowrap", !isOpen && "opacity-0 w-0 overflow-hidden")}>
            Logout
          </span>
        </button>
      </div>
    </aside>
  );
}
