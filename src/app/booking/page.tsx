"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, ChevronRight, User, Calendar as CalendarIcon, Clock, Stethoscope } from "lucide-react";
import clsx from "clsx";

function BookingForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [step, setStep] = useState(1);
  const [services, setServices] = useState<any[]>([]);
  const [doctors, setDoctors] = useState<any[]>([]);
  
  const [selectedService, setSelectedService] = useState(searchParams.get("service") || "");
  const [selectedDoctor, setSelectedDoctor] = useState(searchParams.get("doctor") || "");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [patientInfo, setPatientInfo] = useState({ name: "", email: "", phone: "", notes: "" });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // In a real app, we would fetch these from the API. For this UI, we will mock the fetch.
  useEffect(() => {
    // Mock fetching services and doctors for the UI
    setServices([
      { id: "dental-implants", name: "Dental Implants", cost: 3000 },
      { id: "root-canal-treatment", name: "Root Canal Treatment (RCT)", cost: 800 },
      { id: "orthodontics-aligners", name: "Orthodontics & Aligners", cost: 4500 },
      { id: "cosmetic-dentistry", name: "Cosmetic Dentistry", cost: 500 },
      { id: "general-preventive-care", name: "General & Preventive Care", cost: 150 },
      { id: "oral-surgery", name: "Oral Surgery", cost: 600 },
      { id: "pediatric-dentistry", name: "Pediatric Dentistry", cost: 200 },
    ]);
    setDoctors([
      { id: "doc1", name: "Dr. Sarah Jenkins", specialization: "Orthodontics" },
      { id: "doc2", name: "Dr. Michael Chen", specialization: "Cosmetic Dentistry" },
    ]);
  }, []);

  const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"];

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-24 px-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-10 text-center">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Booking Confirmed!</h2>
          <p className="text-gray-600 mb-8">
            Your appointment has been successfully scheduled. We have sent a confirmation email with all the details.
          </p>
          <button 
            onClick={() => router.push("/")}
            className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-colors"
          >
            Return Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Progress */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Book an Appointment</h1>
          <p className="text-gray-600">Select your preferred service, doctor, and time slot.</p>
        </div>

        <div className="flex justify-center items-center mb-12">
          {[1, 2, 3, 4].map((s, i) => (
            <div key={s} className="flex items-center">
              <div className={clsx(
                "w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors duration-300",
                step >= s ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-500"
              )}>
                {s}
              </div>
              {i < 3 && (
                <div className={clsx(
                  "w-16 md:w-24 h-1 mx-2 transition-colors duration-300",
                  step > s ? "bg-blue-600" : "bg-gray-200"
                )} />
              )}
            </div>
          ))}
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10 border border-gray-100">
          
          {/* Step 1: Select Service */}
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <Stethoscope className="text-blue-600" /> Select Treatment
              </h2>
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                {services.map(s => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedService(s.id)}
                    className={clsx(
                      "p-6 rounded-2xl border-2 text-left transition-all",
                      selectedService === s.id ? "border-blue-600 bg-blue-50" : "border-gray-100 hover:border-blue-200"
                    )}
                  >
                    <h3 className="font-bold text-gray-900 text-lg">{s.name}</h3>
                    <p className="text-blue-600 font-medium">From ₹{s.cost}</p>
                  </button>
                ))}
              </div>
              <div className="flex justify-end">
                <button 
                  onClick={() => setStep(2)} 
                  disabled={!selectedService}
                  className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-all"
                >
                  Continue <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Select Doctor */}
          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <User className="text-blue-600" /> Choose a Specialist
              </h2>
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                {doctors.map(d => (
                  <button
                    key={d.id}
                    onClick={() => setSelectedDoctor(d.id)}
                    className={clsx(
                      "p-6 rounded-2xl border-2 text-left transition-all",
                      selectedDoctor === d.id ? "border-blue-600 bg-blue-50" : "border-gray-100 hover:border-blue-200"
                    )}
                  >
                    <h3 className="font-bold text-gray-900 text-lg">{d.name}</h3>
                    <p className="text-gray-500">{d.specialization}</p>
                  </button>
                ))}
              </div>
              <div className="flex justify-between">
                <button onClick={() => setStep(1)} className="text-gray-600 font-medium px-6 py-3 hover:text-gray-900 transition-colors">Back</button>
                <button 
                  onClick={() => setStep(3)} 
                  disabled={!selectedDoctor}
                  className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-all"
                >
                  Continue <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Select Date & Time */}
          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="grid md:grid-cols-2 gap-10 mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                    <CalendarIcon className="text-blue-600" /> Select Date
                  </h2>
                  <input 
                    type="date" 
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-600 outline-none"
                  />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                    <Clock className="text-blue-600" /> Available Slots
                  </h2>
                  <div className="grid grid-cols-2 gap-3">
                    {timeSlots.map(t => (
                      <button
                        key={t}
                        onClick={() => setTimeSlot(t)}
                        className={clsx(
                          "py-3 rounded-lg border font-medium transition-all text-sm",
                          timeSlot === t ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-700 border-gray-200 hover:border-blue-600 hover:text-blue-600"
                        )}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex justify-between">
                <button onClick={() => setStep(2)} className="text-gray-600 font-medium px-6 py-3 hover:text-gray-900 transition-colors">Back</button>
                <button 
                  onClick={() => setStep(4)} 
                  disabled={!date || !timeSlot}
                  className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-all"
                >
                  Continue <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Patient Details & Confirm */}
          {step === 4 && (
            <form onSubmit={handleBooking} className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Patient Details</h2>
              
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input required type="text" value={patientInfo.name} onChange={e => setPatientInfo({...patientInfo, name: e.target.value})} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <input required type="tel" value={patientInfo.phone} onChange={e => setPatientInfo({...patientInfo, phone: e.target.value})} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 outline-none" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input required type="email" value={patientInfo.email} onChange={e => setPatientInfo({...patientInfo, email: e.target.value})} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 outline-none" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Any specific problems? (Optional)</label>
                  <textarea rows={3} value={patientInfo.notes} onChange={e => setPatientInfo({...patientInfo, notes: e.target.value})} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 outline-none"></textarea>
                </div>
              </div>

              {/* Summary */}
              <div className="bg-blue-50 p-6 rounded-2xl mb-8">
                <h3 className="font-bold text-gray-900 mb-4">Booking Summary</h3>
                <div className="space-y-2 text-sm text-gray-700">
                  <p><strong>Date & Time:</strong> {date} at {timeSlot}</p>
                  <p><strong>Consultation Fee:</strong> ₹500 (Payable at clinic)</p>
                  <p><strong>Clinic:</strong> Vedanta Dental Clinic & Implant Centre</p>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <button type="button" onClick={() => setStep(3)} className="text-gray-600 font-medium px-6 py-3 hover:text-gray-900 transition-colors">Back</button>
                <button 
                  type="submit"
                  disabled={loading}
                  className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 disabled:opacity-70 transition-all flex items-center justify-center min-w-[200px]"
                >
                  {loading ? (
                    <span className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  ) : "Confirm Booking"}
                </button>
              </div>
            </form>
          )}

        </div>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <BookingForm />
    </Suspense>
  );
}
