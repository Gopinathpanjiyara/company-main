"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { FaCheckCircle, FaArrowLeft, FaSpinner } from "react-icons/fa";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Head from "next/head";
import { Suspense } from "react";

function SuccessContent() {
  const searchParams = useSearchParams();
  const jobTitle = searchParams.get("job");
  
  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700 text-center">
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full flex items-center justify-center">
            <FaCheckCircle className="text-5xl text-cyan-500" />
          </div>
        </div>
        
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-4">Application Submitted!</h1>
        
        <p className="text-gray-300 mb-6">
          Thank you for applying to {jobTitle ? `the ${jobTitle} position` : "join our team"} at Scarflow. We've received your application and will review it shortly.
        </p>
        
        <div className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl border border-gray-700 mb-8">
          <h2 className="text-xl font-bold text-white mb-4">What happens next?</h2>
          <ol className="text-left text-gray-300 space-y-3">
            <li className="flex items-start gap-3">
              <span className="bg-cyan-500/20 p-1 rounded-full text-cyan-500 flex-shrink-0 mt-1">1</span>
              <span>Our hiring team will review your application (typically within 1-2 business days).</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="bg-cyan-500/20 p-1 rounded-full text-cyan-500 flex-shrink-0 mt-1">2</span>
              <span>If your qualifications match our requirements, we'll contact you to schedule an initial interview.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="bg-cyan-500/20 p-1 rounded-full text-cyan-500 flex-shrink-0 mt-1">3</span>
              <span>If you don't hear from us within a week, feel free to reach out to hr@scarflow.in for an update.</span>
            </li>
          </ol>
        </div>
        
        <Link 
          href="/careers" 
          className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-md font-medium hover:from-cyan-600 hover:to-blue-700 transition duration-300"
        >
          <FaArrowLeft /> Back to Careers
        </Link>
      </div>
    </div>
  );
}

function LoadingFallback() {
  return (
    <div className="flex justify-center items-center h-64">
      <FaSpinner className="animate-spin text-4xl text-cyan-500" />
    </div>
  );
}

export default function ApplicationSuccess() {
  return (
    <>
      <Head>
        <title>Application Submitted | Careers at Scarflow</title>
        <meta name="description" content="Thank you for applying to Scarflow. Your application has been received and will be reviewed by our team." />
        <meta name="robots" content="noindex,nofollow" />
      </Head>
      <Navbar />
      <main className="pt-24 pb-16 bg-black min-h-screen">
        <div className="container mx-auto px-6 md:px-12">
          <Suspense fallback={<LoadingFallback />}>
            <SuccessContent />
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  );
} 