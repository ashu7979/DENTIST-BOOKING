import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <div className="bg-blue-600 py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80')] opacity-20 bg-cover bg-center" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Story</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            A decade of delivering excellence in dental care, creating beautiful smiles, and ensuring patient comfort.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Content Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Redefining the Dental Experience</h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Founded in 2010, Vedanta Dental Clinic & Implant Centre was born from a vision to change how people perceive dental visits. We wanted to create an environment that feels less like a clinic and more like a wellness spa.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our mission is to provide world-class dental treatments using the most advanced technology while prioritizing patient comfort, safety, and satisfaction. We believe that everyone deserves a healthy, beautiful smile.
            </p>
            
            <div className="space-y-4">
              {[
                "Over 10,000+ Happy Patients",
                "Award-winning Team of Specialists",
                "State-of-the-art Infrastructure",
                "Strict Sterilization Protocols"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-blue-600 shrink-0" />
                  <span className="text-gray-800 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4 mt-12">
              <div className="relative h-64 rounded-2xl overflow-hidden">
                <Image src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80" alt="Clinic interior" fill className="object-cover" />
              </div>
              <div className="relative h-48 rounded-2xl overflow-hidden">
                <Image src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80" alt="Dentist working" fill className="object-cover" />
              </div>
            </div>
            <div className="space-y-4">
              <div className="relative h-48 rounded-2xl overflow-hidden">
                <Image src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&q=80" alt="Dental tools" fill className="object-cover" />
              </div>
              <div className="relative h-64 rounded-2xl overflow-hidden">
                <Image src="https://images.unsplash.com/photo-1598256989800-fea5ce5146f2?auto=format&fit=crop&q=80" alt="Happy patient" fill className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
