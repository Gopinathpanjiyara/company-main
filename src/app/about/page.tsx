import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaCheckCircle, FaArrowRight, FaUsers, FaShieldAlt, FaLightbulb, FaGlobe } from "react-icons/fa";
import AboutImage from "@/assets/ChatGPT Image Jul 16, 2025, 02_03_57 PM.png";

export const metadata: Metadata = {
  title: "About Us | Scarflow",
  description: "Learn about Scarflow's mission, values, and team of cybersecurity experts dedicated to protecting businesses from digital threats.",
  alternates: {
    canonical: "/about",
  },
};

const features = [
  "24/7 Security Operations Center",
  "Advanced Threat Intelligence",
  "Certified Security Experts",
  "Rapid Incident Response",
  "Compliance Management",
  "Custom Security Solutions"
];

const values = [
  {
    icon: <FaShieldAlt className="text-3xl text-cyan-500" />,
    title: "Protection",
    description: "We are committed to providing the highest level of protection for our clients' digital assets and infrastructure."
  },
  {
    icon: <FaUsers className="text-3xl text-cyan-500" />,
    title: "Collaboration",
    description: "We work closely with our clients to understand their unique security needs and develop tailored solutions."
  },
  {
    icon: <FaLightbulb className="text-3xl text-cyan-500" />,
    title: "Innovation",
    description: "We continuously evolve our security approaches to stay ahead of emerging threats and technologies."
  },
  {
    icon: <FaGlobe className="text-3xl text-cyan-500" />,
    title: "Global Perspective",
    description: "We maintain a global view of the threat landscape to provide comprehensive protection for our clients."
  }
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-16 bg-gradient-to-b from-black to-gray-900">
          <div className="container mx-auto px-6 md:px-12">
            <div className="text-center mb-12">
              <h1 className="text-3xl md:text-5xl font-bold mb-4 text-white">
                About <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Scarflow</span>
              </h1>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Dedicated to protecting businesses from evolving digital threats with innovative cybersecurity solutions.
              </p>
            </div>
          </div>
        </section>
        
        {/* Main About Section */}
        <section className="py-16 bg-black">
          <div className="container mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="md:w-1/2">
                <div className="relative">
                  {/* Main image with cyber security theme */}
                  <div className="relative z-10 rounded-xl overflow-hidden shadow-2xl shadow-cyan-500/20 border border-gray-800">
                    <div className="aspect-[4/3] relative">
                      <Image
                        src={AboutImage}
                        alt="Scarflow Cybersecurity Team"
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                    </div>
                  </div>
                  
                  {/* Background decorative elements */}
                  <div className="absolute top-8 -left-8 w-full h-full border-2 border-cyan-500/30 rounded-xl -z-10"></div>
                  <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full blur-2xl -z-10"></div>
                </div>
              </div>

              <div className="md:w-1/2">
                <h2 className="text-3xl font-bold mb-6 text-white">Our Story</h2>
                
                <p className="text-gray-300 mb-6">
                  Founded in 2025, Scarflow has rapidly emerged as a leader in cybersecurity solutions, protecting businesses of all sizes from increasingly sophisticated digital threats.
                </p>
                
                <p className="text-gray-300 mb-6">
                  Our team of security experts combines decades of experience with cutting-edge technology to deliver comprehensive protection that evolves alongside the threat landscape. We don't just react to threats—we anticipate them.
                </p>
                
                <p className="text-gray-300 mb-8">
                  What started as a small team of passionate security professionals has grown into a global organization with offices in major tech hubs around the world. Despite our growth, we maintain our core mission: to make the digital world safer for businesses and their customers.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <FaCheckCircle className="text-cyan-500 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Our Values */}
        <section className="py-16 bg-gradient-to-b from-gray-900 to-black">
          <div className="container mx-auto px-6 md:px-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-white">Our Values</h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                The core principles that guide our approach to cybersecurity and client relationships.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div key={index} className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700">
                  <div className="mb-4">{value.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                  <p className="text-gray-400">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Stats Section */}
        <section className="py-16 bg-black">
          <div className="container mx-auto px-6 md:px-12">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border border-gray-700 p-8 md:p-12">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4 text-white">Our Impact</h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                  The results of our commitment to excellence in cybersecurity.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-5xl font-bold text-cyan-400 mb-2">500+</div>
                  <div className="text-xl text-white mb-1">Clients Protected</div>
                  <p className="text-gray-400">Across various industries and sizes</p>
                </div>
                
                <div>
                  <div className="text-5xl font-bold text-cyan-400 mb-2">99.9%</div>
                  <div className="text-xl text-white mb-1">Threat Detection</div>
                  <p className="text-gray-400">With our advanced monitoring systems</p>
                </div>
                
                <div>
                  <div className="text-5xl font-bold text-cyan-400 mb-2">24/7</div>
                  <div className="text-xl text-white mb-1">Monitoring</div>
                  <p className="text-gray-400">By our expert security team</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-b from-black to-gray-900">
          <div className="container mx-auto px-6 md:px-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Join Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Mission</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
              Become part of our team or partner with us to protect your business from evolving digital threats.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/careers" 
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:from-cyan-600 hover:to-blue-700 transition duration-300"
              >
                Join Our Team <FaArrowRight />
              </Link>
              <Link 
                href="/contact" 
                className="inline-flex items-center justify-center gap-2 bg-gray-800 text-white px-8 py-3 rounded-lg font-medium hover:bg-gray-700 transition duration-300"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
} 