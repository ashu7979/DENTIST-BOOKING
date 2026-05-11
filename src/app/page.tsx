"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star, Shield, Clock, Heart, Award, CheckCircle2 } from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const stagger = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.2 }
};

const item = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true }
};

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-gray-50">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=2000"
            alt="Dental Clinic"
            fill
            className="object-cover opacity-15"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-transparent" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center w-full py-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-6">
              <Star className="w-4 h-4 fill-current" />
              <span>Rated 4.9/5 by 5,000+ Happy Patients</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
              Design Your <span className="text-blue-600 relative inline-block">
                Perfect Smile
                <svg className="absolute w-full h-3 -bottom-1 text-blue-200 left-0" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-xl">
              Experience world-class dental care with advanced technology and expert specialists. Your journey to a healthier, brighter smile starts here.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/booking"
                className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-full font-bold text-lg hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/20 transition-all active:scale-95"
              >
                Book Appointment
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/services"
                className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-white text-gray-900 border-2 border-gray-200 rounded-full font-bold text-lg hover:border-gray-300 hover:bg-gray-50 transition-all active:scale-95"
              >
                Our Services
              </Link>
            </div>
            
            <div className="mt-12 flex items-center gap-8 text-sm font-medium text-gray-500">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-teal-500" />
                <span>Certified Experts</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-teal-500" />
                <span>24/7 Emergency</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white p-2">
              <Image
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=1000"
                alt="Happy Patient"
                width={600}
                height={800}
                className="rounded-xl object-cover h-[600px] w-full"
              />
              
              {/* Floating Badge */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-lg">15+ Years</p>
                  <p className="text-gray-500 text-sm">Experience</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-3">Why Choose Vedanta Dental</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Redefining Dental Excellence</h3>
            <p className="text-gray-600 text-lg">We combine state-of-the-art technology with compassionate care to provide you with the best possible dental experience.</p>
          </motion.div>

          <motion.div variants={stagger} initial="initial" whileInView="whileInView" className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: "Advanced Technology", desc: "We use the latest equipment including 3D scanners and laser dentistry for painless treatments." },
              { icon: Heart, title: "Comfort First", desc: "Our clinic is designed to be a relaxing, anxiety-free environment with luxury amenities." },
              { icon: Award, title: "Expert Specialists", desc: "Our team consists of highly qualified doctors specialized in various fields of dentistry." }
            ].map((feature, idx) => (
              <motion.div key={idx} variants={item} className="bg-gray-50 p-8 rounded-3xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100">
                <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h4>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-16">
            <motion.div {...fadeIn} className="max-w-2xl">
              <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-3">Our Services</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900">Comprehensive Dental Care</h3>
            </motion.div>
            <motion.div {...fadeIn} className="hidden md:block">
              <Link href="/services" className="text-blue-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                View All Services <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          <motion.div variants={stagger} initial="initial" whileInView="whileInView" className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Cosmetic Dentistry", desc: "Smile makeovers, teeth whitening, veneers, and high-quality ceramic crowns.", img: "https://images.unsplash.com/photo-1598256989800-fea5ce5146f2?auto=format&fit=crop&q=80&w=600" },
              { title: "Dental Implants", desc: "Advanced, permanent solutions for replacing missing teeth with natural-looking results.", img: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&q=80&w=600" },
              { title: "Orthodontics & Aligners", desc: "Traditional braces and modern clear aligners to straighten your teeth perfectly.", img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600" },
            ].map((service, idx) => (
              <motion.div key={idx} variants={item} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="relative h-64 w-full overflow-hidden">
                  <Image src={service.img} alt={service.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-8">
                  <h4 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">{service.title}</h4>
                  <p className="text-gray-600 mb-6">{service.desc}</p>
                  <Link href="/services" className="inline-flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div {...fadeIn}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready for your perfect smile?</h2>
            <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
              Join thousands of happy patients who trust Vedanta Dental Clinic for their dental care. Book your consultation today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/booking" className="inline-flex justify-center items-center px-8 py-4 bg-white text-blue-600 rounded-full font-bold text-lg hover:bg-blue-50 transition-colors shadow-xl">
                Book Appointment Online
              </Link>
              <a href="tel:+18001234567" className="inline-flex justify-center items-center px-8 py-4 bg-blue-700 text-white border border-blue-500 rounded-full font-bold text-lg hover:bg-blue-800 transition-colors">
                Call Us: (800) 123-4567
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
