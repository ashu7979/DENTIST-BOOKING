import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ArrowRight, Sparkles, Activity, Shield, Smile, Sun } from "lucide-react";

// Helper to map string icons to Lucide components
const IconMap: Record<string, any> = {
  sparkles: Sparkles,
  activity: Activity,
  shield: Shield,
  smile: Smile,
  sun: Sun,
};

export default async function ServicesPage() {
  const services = await prisma.service.findMany();

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      {/* Hero Section with Image */}
      <div className="bg-blue-600 py-24 relative overflow-hidden mb-16">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1598256989800-fea5ce5146f2?auto=format&fit=crop&q=80')] opacity-20 bg-cover bg-center" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Premium Treatments</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            We offer a wide range of specialized dental services to cater to your specific needs, using the latest technology in a comfortable environment.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = IconMap[service.icon || 'smile'] || Smile;
            
            return (
              <div key={service.id} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-gray-100 group flex flex-col">
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.name}</h3>
                <p className="text-gray-600 mb-6 flex-1">{service.description}</p>
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-100">
                  <span className="text-gray-900 font-semibold">From ₹{service.cost}</span>
                  <Link href={`/booking?service=${service.id}`} className="inline-flex items-center gap-2 text-blue-600 font-medium hover:text-blue-800">
                    Book Now <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
