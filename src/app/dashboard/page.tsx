import DashboardSidebar from "@/components/dashboard-sidebar";
import { Calendar as CalendarIcon, Clock, Activity, FileText } from "lucide-react";

export default function PatientDashboard() {
  return (
    <div className="flex flex-col md:flex-row bg-gray-50 min-h-[calc(100vh-80px)]">
      <DashboardSidebar role="PATIENT" />
      <div className="flex-1 p-4 md:p-8 w-full md:max-w-[calc(100vw-16rem)]">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 mt-4 md:mt-0">Welcome back, John!</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4">
              <CalendarIcon className="w-6 h-6" />
            </div>
            <p className="text-gray-500 font-medium">Upcoming Visits</p>
            <p className="text-3xl font-bold text-gray-900">1</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center mb-4">
              <Activity className="w-6 h-6" />
            </div>
            <p className="text-gray-500 font-medium">Past Treatments</p>
            <p className="text-3xl font-bold text-gray-900">4</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-4">
              <FileText className="w-6 h-6" />
            </div>
            <p className="text-gray-500 font-medium">Prescriptions</p>
            <p className="text-3xl font-bold text-gray-900">2</p>
          </div>
        </div>

        <h2 className="text-xl font-bold text-gray-900 mb-6">Upcoming Appointment</h2>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="bg-blue-600 text-white w-20 h-20 rounded-2xl flex flex-col items-center justify-center font-bold">
              <span className="text-sm uppercase tracking-wider opacity-80">Nov</span>
              <span className="text-2xl">14</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">Teeth Cleaning</h3>
              <p className="text-gray-600 flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4" /> 10:00 AM - 11:00 AM
              </p>
              <p className="text-blue-600 font-medium text-sm">with Dr. Sarah Jenkins</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="px-6 py-2.5 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors">Reschedule</button>
            <button className="px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors">Join Video Waitlist</button>
          </div>
        </div>
      </div>
    </div>
  );
}
