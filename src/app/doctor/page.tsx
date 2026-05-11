import DashboardSidebar from "@/components/dashboard-sidebar";

export default function DoctorDashboard() {
  return (
    <div className="flex flex-col md:flex-row bg-gray-50 min-h-[calc(100vh-80px)]">
      <DashboardSidebar role="DOCTOR" />
      <div className="flex-1 p-4 md:p-8 w-full md:max-w-[calc(100vw-16rem)] overflow-x-hidden">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 mt-4 md:mt-0">Doctor Schedule</h1>
        
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <h2 className="text-xl font-bold text-gray-900">Today's Appointments</h2>
            <div className="text-sm font-medium text-gray-500">Nov 14, 2026</div>
          </div>
          <div className="divide-y divide-gray-100">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="font-bold text-gray-900 w-24">10:00 AM</div>
                  <div>
                    <h3 className="font-bold text-gray-900">John Doe</h3>
                    <p className="text-sm text-gray-500">Teeth Cleaning • Returning Patient</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="px-4 py-2 text-blue-600 font-semibold hover:bg-blue-50 rounded-lg transition-colors">View Records</button>
                  <button className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">Start Visit</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
