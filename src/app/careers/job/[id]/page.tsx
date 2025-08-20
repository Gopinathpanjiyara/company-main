import Link from "next/link";
import { FaArrowLeft, FaMapMarkerAlt, FaClock, FaBuilding } from "react-icons/fa";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getJobById } from "@/db/jobService";
import { notFound } from "next/navigation";
import type { Job } from "@/types/job";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const job = await getJobById(resolvedParams.id);
  
  if (!job) {
    return {
      title: "Job Not Found | Scarflow",
      description: "Explore career opportunities at Scarflow.",
      robots: {
        index: false,
        follow: true,
      },
    };
  }
  
  return {
    title: `${job.title} | Careers at Scarflow`,
    description: `Join Scarflow as a ${job.title} and help protect businesses from evolving digital threats. ${job.description.substring(0, 100)}...`,
    alternates: {
      canonical: `/careers/job/${job.id}`,
    },
    openGraph: {
      title: `${job.title} - Join Our Team at Scarflow`,
      description: `We're hiring a ${job.title}. ${job.description.substring(0, 150)}...`,
      type: "website",
    },
    keywords: [
      `${job.title.toLowerCase()} jobs`,
      "cybersecurity careers",
      job.department.toLowerCase(),
      "information security jobs",
      job.location.replace(", ", " ").toLowerCase(),
    ],
  };
}

export default async function JobDetail({ params }: Props) {
  const resolvedParams = await params;
  const job = await getJobById(resolvedParams.id);
  
  if (!job) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16 bg-black">
        <div className="container mx-auto px-6 md:px-12">
          <Link 
            href="/careers" 
            className="inline-flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition duration-300 mb-8"
          >
            <FaArrowLeft /> Back to Careers
          </Link>
          
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700">
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-4">{job.title}</h1>
            
            <div className="flex flex-wrap gap-4 mb-8">
              <span className="inline-flex items-center gap-2 text-gray-400">
                <FaBuilding /> {job.department}
              </span>
              <span className="inline-flex items-center gap-2 text-gray-400">
                <FaMapMarkerAlt /> {job.location}
              </span>
              <span className="inline-flex items-center gap-2 text-gray-400">
                <FaClock /> {job.type}
              </span>
            </div>
            
            <div className="mb-8">
              <h2 className="text-xl font-bold text-white mb-4">Job Description</h2>
              <p className="text-gray-300 mb-6">{job.description}</p>
            </div>
            
            <div className="mb-8">
              <h2 className="text-xl font-bold text-white mb-4">Responsibilities</h2>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                {job.responsibilities.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
            
            <div className="mb-8">
              <h2 className="text-xl font-bold text-white mb-4">Requirements</h2>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                {job.requirements.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
            
            <div className="mb-12">
              <h2 className="text-xl font-bold text-white mb-4">Qualifications</h2>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                {job.qualifications.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl border border-gray-700">
              <h2 className="text-xl font-bold text-white mb-4">Apply for this Position</h2>
              <p className="text-gray-300 mb-6">
                Ready to join our team? Submit your application by clicking the button below. Please include your resume and a cover letter explaining why you're interested in this position.
              </p>
              <Link 
                href={`/careers/apply/${job.id}`} 
                className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-md font-medium hover:from-cyan-600 hover:to-blue-700 transition duration-300"
              >
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
} 