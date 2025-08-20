import type { Metadata } from "next";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";
import JobListings from "@/components/careers/JobListings";
import CareerHero from "@/components/careers/CareerHero";
import WorkCulture from "@/components/careers/WorkCulture";
import Benefits from "@/components/careers/Benefits";
import ApplicationProcess from "@/components/careers/ApplicationProcess";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Careers at Scarflow | Join Our Cybersecurity Team",
  description: "Join Scarflow's team of cybersecurity experts and help protect businesses from evolving digital threats. Explore our open positions and benefits.",
  alternates: {
    canonical: "/careers",
  },
  openGraph: {
    title: "Careers at Scarflow Cybersecurity",
    description: "Join our team of cybersecurity experts and help protect businesses from evolving digital threats. View open positions and apply today.",
  },
  keywords: [
    "cybersecurity careers", 
    "security jobs", 
    "information security careers", 
    "cybersecurity employment", 
    "security engineer jobs", 
    "penetration tester careers"
  ],
};

export default function Careers() {
  return (
    <>
      <Navbar />
      <main>
        <CareerHero />
        <WorkCulture />
        <Benefits />
        <JobListings />
        <ApplicationProcess />
        <div className="bg-black py-12">
          <div className="container mx-auto px-6 md:px-12">
            <Link 
              href="/" 
              className="inline-flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition duration-300"
            >
              <FaArrowLeft /> Back to Home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
} 