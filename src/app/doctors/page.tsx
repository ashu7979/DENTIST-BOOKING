import { prisma } from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";
import { Star, Clock, ArrowRight } from "lucide-react";

export default async function DoctorsPage() {
  const doctors = await prisma.user.findMany({
    where: { role: "DOCTOR" },
    include: { doctorProfile: true },
  });

  return (
    <div className="bg-white min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Meet Our Specialists</h1>
          <p className="text-xl text-gray-600">
            Our team of highly qualified and experienced dentists are dedicated to providing you with the best possible care.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {doctors.map((doctor) => (
            <div key={doctor.id} className="bg-gray-50 rounded-3xl overflow-hidden hover:shadow-2xl transition-shadow group">
              <div className="relative h-80 w-full bg-gray-200">
                <Image 
                  src={doctor.image || "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600"} 
                  alt={doctor.name || "Doctor"}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{doctor.name}</h3>
                    <p className="text-blue-600 font-medium">{doctor.doctorProfile?.specialization}</p>
                  </div>
                  <div className="flex items-center gap-1 bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm font-semibold">
                    <Star className="w-4 h-4 fill-current" />
                    5.0
                  </div>
                </div>
                
                <p className="text-gray-600 mb-6 line-clamp-3">
                  {doctor.doctorProfile?.about}
                </p>

                <div className="space-y-3 mb-8 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-900">Experience:</span> {doctor.doctorProfile?.experience} Years
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span>{doctor.doctorProfile?.availableDays}</span>
                  </div>
                </div>

                <Link
                  href={`/booking?doctor=${doctor.id}`}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-blue-600 transition-colors"
                >
                  Book Consultation <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
