"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Calendar, History, FileText, Settings, Users, Activity, LogOut, Menu, X } from "lucide-react";
import clsx from "clsx";
import { useState } from "react";

export default function DashboardSidebar({ role = "PATIENT" }: { role?: "PATIENT" | "DOCTOR" | "ADMIN" }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const patientLinks = [
    { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { name: "My Appointments", href: "/dashboard/appointments", icon: Calendar },
    { name: "Medical History", href: "/dashboard/history", icon: History },
    { name: "Prescriptions", href: "/dashboard/prescriptions", icon: FileText },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ];

  const doctorLinks = [
    { name: "Schedule", href: "/doctor", icon: Calendar },
    { name: "Patients", href: "/doctor/patients", icon: Users },
    { name: "Treatments", href: "/doctor/treatments", icon: Activity },
    { name: "Settings", href: "/doctor/settings", icon: Settings },
  ];

  const adminLinks = [
    { name: "Overview", href: "/admin", icon: LayoutDashboard },
    { name: "All Patients", href: "/admin/patients", icon: Users },
    { name: "All Doctors", href: "/admin/doctors", icon: Activity },
    { name: "Appointments", href: "/admin/appointments", icon: Calendar },
    { name: "Settings", href: "/admin/settings", icon: Settings },
  ];

  const links = role === "ADMIN" ? adminLinks : role === "DOCTOR" ? doctorLinks : patientLinks;

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed bottom-6 right-6 z-50 bg-blue-600 text-white p-4 rounded-full shadow-2xl hover:bg-blue-700 transition-colors"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-gray-900/50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={clsx(
        "fixed md:static inset-y-0 left-0 z-40 w-72 md:w-64 bg-white border-r border-gray-200 flex flex-col min-h-screen md:min-h-[calc(100vh-80px)] transition-transform duration-300 transform",
        isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        <div className="p-6">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Menu</h2>
          <nav className="space-y-1">
            {links.map(link => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={clsx(
                    "flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors",
                    isActive ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  )}
                >
                  <Icon className={clsx("w-5 h-5", isActive ? "text-blue-600" : "text-gray-400")} />
                  {link.name}
                </Link>
              )
            })}
          </nav>
        </div>
        <div className="mt-auto p-6 border-t border-gray-100">
          <button className="flex items-center gap-3 px-4 py-3 w-full rounded-xl font-medium text-red-600 hover:bg-red-50 transition-colors text-left">
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </div>
    </>
  );
}
