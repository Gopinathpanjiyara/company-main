import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Solutions from "@/components/Solutions";
import Footer from "@/components/Footer";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export const metadata: Metadata = {
  title: "Scarflow | Enterprise-Grade Cybersecurity Solutions",
  description: "Protect your business with Scarflow's enterprise-grade cybersecurity solutions. Expert security services to defend against evolving digital threats.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Solutions />
        
        {/* About Us CTA */}
        <section className="py-16 bg-gradient-to-b from-black to-gray-900">
          <div className="container mx-auto px-6 md:px-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Discover Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Story</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
              Learn more about our mission, values, and the team behind Scarflow's innovative cybersecurity solutions.
            </p>
            <Link 
              href="/about" 
              className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:from-cyan-600 hover:to-blue-700 transition duration-300"
            >
              About Us <FaArrowRight />
            </Link>
          </div>
        </section>
        
        {/* Contact CTA */}
        <section className="py-16 bg-gradient-to-b from-gray-900 to-black">
          <div className="container mx-auto px-6 md:px-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Secure</span> Your Business?
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
              Contact our team of security experts today for a consultation and discover how we can help protect your digital assets.
            </p>
            <Link 
              href="/contact" 
              className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:from-cyan-600 hover:to-blue-700 transition duration-300"
            >
              Contact Us <FaArrowRight />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
