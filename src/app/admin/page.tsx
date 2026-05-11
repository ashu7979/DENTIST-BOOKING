import DashboardSidebar from "@/components/dashboard-sidebar";
import { Users, Activity, Calendar, DollarSign } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="flex flex-col md:flex-row bg-gray-50 min-h-[calc(100vh-80px)]">
      <DashboardSidebar role="ADMIN" />
      <div className="flex-1 p-4 md:p-8 w-full md:max-w-[calc(100vw-16rem)]">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 mt-4 md:mt-0">Clinic Overview</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4">
              <Users className="w-6 h-6" />
            </div>
            <p className="text-gray-500 font-medium">Total Patients</p>
            <p className="text-3xl font-bold text-gray-900">1,245</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center mb-4">
              <Activity className="w-6 h-6" />
            </div>
            <p className="text-gray-500 font-medium">Active Doctors</p>
            <p className="text-3xl font-bold text-gray-900">12</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-4">
              <Calendar className="w-6 h-6" />
            </div>
            <p className="text-gray-500 font-medium">Appointments Today</p>
            <p className="text-3xl font-bold text-gray-900">34</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center mb-4">
              <DollarSign className="w-6 h-6" />
            </div>
            <p className="text-gray-500 font-medium">Revenue Today</p>
            <p className="text-3xl font-bold text-gray-900">$4,520</p>
          </div>
        </div>
      </div>
    </div>
  );
}
