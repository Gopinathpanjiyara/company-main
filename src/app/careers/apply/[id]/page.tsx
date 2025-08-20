"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaArrowLeft, FaUpload, FaSpinner } from "react-icons/fa";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getJobById } from "@/db/jobService";
import { uploadFile } from "@/db/fileService";
import { submitJobApplication } from "@/db/jobService";
import type { Job, JobApplication } from "@/types/job";
import { notFound } from "next/navigation";
import Head from "next/head";
import { use } from "react";

// Since this is a client component, we can't use metadata export
// Instead, we'll use Head component for SEO

export default function JobApplication({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const jobId = resolvedParams.id;
  
  const router = useRouter();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pageTitle, setPageTitle] = useState("Job Application | Scarflow");
  const [pageDescription, setPageDescription] = useState("Apply for a position at Scarflow and join our cybersecurity team.");
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    resume: null as File | null,
    coverLetter: null as File | null,
    linkedin: "",
    website: "",
    howHeard: "",
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  useEffect(() => {
    async function fetchJob() {
      try {
        const jobData = await getJobById(jobId);
        if (!jobData) {
          setError("Job not found");
          return;
        }
        setJob(jobData);
        setPageTitle(`Apply for ${jobData.title} | Careers at Scarflow`);
        setPageDescription(`Apply for the ${jobData.title} position at Scarflow and help protect businesses from evolving digital threats.`);
      } catch (err) {
        console.error("Error fetching job:", err);
        setError("Failed to load job details");
      } finally {
        setLoading(false);
      }
    }
    
    fetchJob();
  }, [jobId]);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    
    // Clear error when field is edited
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, files } = e.target;
    if (files && files.length > 0) {
      setFormData(prev => ({
        ...prev,
        [name]: files[0],
      }));
      
      // Clear error when field is edited
      if (errors[name]) {
        setErrors(prev => {
          const newErrors = { ...prev };
          delete newErrors[name];
          return newErrors;
        });
      }
    }
  };
  
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }
    
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    
    if (!formData.resume) {
      newErrors.resume = "Resume is required";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!job) return;
    
    if (validateForm()) {
      setIsSubmitting(true);
      
      try {
        // Upload resume
        const resumeResult = await uploadFile(formData.resume!, 'applications');
        if (resumeResult.error || !resumeResult.url) {
          throw new Error('Failed to upload resume');
        }
        
        // Upload cover letter if provided
        let coverLetterUrl = null;
        if (formData.coverLetter) {
          const coverLetterResult = await uploadFile(formData.coverLetter, 'applications');
          if (!coverLetterResult.error && coverLetterResult.url) {
            coverLetterUrl = coverLetterResult.url;
          }
        }
        
        // Submit application
        const application: JobApplication = {
          job_id: job.id,
          first_name: formData.firstName,
          last_name: formData.lastName,
          email: formData.email,
          phone: formData.phone || undefined,
          resume_url: resumeResult.url,
          cover_letter_url: coverLetterUrl || undefined,
          linkedin: formData.linkedin || undefined,
          website: formData.website || undefined,
          how_heard: formData.howHeard || undefined,
          status: 'submitted'
        };
        
        const result = await submitJobApplication(application);
        
        if (!result.success) {
          throw new Error('Failed to submit application');
        }
        
        router.push(`/careers/apply/success?job=${encodeURIComponent(job.title)}`);
      } catch (err) {
        console.error('Error submitting application:', err);
        setErrors({
          form: 'There was an error submitting your application. Please try again.'
        });
        setIsSubmitting(false);
      }
    }
  };
  
  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="noindex,nofollow" />
      </Head>
      <Navbar />
      <main className="pt-24 pb-16 bg-black">
        {loading ? (
          <div className="container mx-auto px-6 md:px-12 flex justify-center items-center h-64">
            <FaSpinner className="animate-spin text-4xl text-cyan-500" />
          </div>
        ) : error || !job ? (
          <div className="container mx-auto px-6 md:px-12">
            <Link 
              href="/careers" 
              className="inline-flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition duration-300 mb-8"
            >
              <FaArrowLeft /> Back to Careers
            </Link>
            
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700 text-center">
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-4">Job Not Found</h1>
              <p className="text-gray-400 mb-6">The job you're looking for doesn't exist or has been removed.</p>
              <Link 
                href="/careers" 
                className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-md font-medium hover:from-cyan-600 hover:to-blue-700 transition duration-300"
              >
                View All Jobs
              </Link>
            </div>
          </div>
        ) : (
          <div className="container mx-auto px-6 md:px-12">
            <Link 
              href={`/careers/job/${job.id}`} 
              className="inline-flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition duration-300 mb-8"
            >
              <FaArrowLeft /> Back to Job Description
            </Link>
            
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700">
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Apply for {job.title}</h1>
              <p className="text-gray-400 mb-8">Fill out the form below to apply for this position. Fields marked with * are required.</p>
              
              {errors.form && (
                <div className="bg-red-500/20 border border-red-500 text-red-400 p-4 rounded-lg mb-6">
                  {errors.form}
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-gray-300 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className={`w-full bg-gray-900 border ${
                        errors.firstName ? "border-red-500" : "border-gray-700"
                      } rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent`}
                      placeholder="Your first name"
                    />
                    {errors.firstName && (
                      <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
                    )}
                  </div>
                  
                  <div>
                    <label htmlFor="lastName" className="block text-gray-300 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className={`w-full bg-gray-900 border ${
                        errors.lastName ? "border-red-500" : "border-gray-700"
                      } rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent`}
                      placeholder="Your last name"
                    />
                    {errors.lastName && (
                      <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
                    )}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-gray-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full bg-gray-900 border ${
                        errors.email ? "border-red-500" : "border-gray-700"
                      } rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent`}
                      placeholder="your.email@example.com"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                    )}
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-gray-300 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                      placeholder="Your phone number"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="resume" className="block text-gray-300 mb-2">
                    Resume/CV *
                  </label>
                  <div className={`flex items-center justify-center w-full border-2 border-dashed ${
                    errors.resume ? "border-red-500" : "border-gray-700"
                  } rounded-lg p-6 cursor-pointer hover:bg-gray-800 transition-colors duration-300`}>
                    <input
                      type="file"
                      id="resume"
                      name="resume"
                      onChange={handleFileChange}
                      className="hidden"
                      accept=".pdf,.doc,.docx"
                    />
                    <label htmlFor="resume" className="cursor-pointer text-center">
                      <div className="flex flex-col items-center">
                        <FaUpload className="text-2xl text-gray-400 mb-2" />
                        <p className="text-gray-300">
                          {formData.resume ? formData.resume.name : "Click to upload your resume (PDF, DOC, DOCX)"}
                        </p>
                        <p className="text-gray-500 text-sm mt-2">Max file size: 5MB</p>
                      </div>
                    </label>
                  </div>
                  {errors.resume && (
                    <p className="text-red-500 text-sm mt-1">{errors.resume}</p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="coverLetter" className="block text-gray-300 mb-2">
                    Cover Letter
                  </label>
                  <div className="flex items-center justify-center w-full border-2 border-dashed border-gray-700 rounded-lg p-6 cursor-pointer hover:bg-gray-800 transition-colors duration-300">
                    <input
                      type="file"
                      id="coverLetter"
                      name="coverLetter"
                      onChange={handleFileChange}
                      className="hidden"
                      accept=".pdf,.doc,.docx"
                    />
                    <label htmlFor="coverLetter" className="cursor-pointer text-center">
                      <div className="flex flex-col items-center">
                        <FaUpload className="text-2xl text-gray-400 mb-2" />
                        <p className="text-gray-300">
                          {formData.coverLetter ? formData.coverLetter.name : "Click to upload your cover letter (PDF, DOC, DOCX)"}
                        </p>
                        <p className="text-gray-500 text-sm mt-2">Max file size: 5MB</p>
                      </div>
                    </label>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="linkedin" className="block text-gray-300 mb-2">
                      LinkedIn Profile
                    </label>
                    <input
                      type="url"
                      id="linkedin"
                      name="linkedin"
                      value={formData.linkedin}
                      onChange={handleChange}
                      className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                      placeholder="https://linkedin.com/in/yourprofile"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="website" className="block text-gray-300 mb-2">
                      Personal Website/Portfolio
                    </label>
                    <input
                      type="url"
                      id="website"
                      name="website"
                      value={formData.website}
                      onChange={handleChange}
                      className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                      placeholder="https://yourwebsite.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="howHeard" className="block text-gray-300 mb-2">
                    How did you hear about us?
                  </label>
                  <select
                    id="howHeard"
                    name="howHeard"
                    value={formData.howHeard}
                    onChange={handleChange}
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  >
                    <option value="">Select an option</option>
                    <option value="LinkedIn">LinkedIn</option>
                    <option value="Indeed">Indeed</option>
                    <option value="Company Website">Company Website</option>
                    <option value="Referral">Referral</option>
                    <option value="Job Board">Job Board</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 rounded-lg font-medium hover:from-cyan-600 hover:to-blue-700 transition duration-300 flex items-center justify-center"
                  >
                    {isSubmitting ? (
                      <>
                        <FaSpinner className="animate-spin mr-2" />
                        Submitting Application...
                      </>
                    ) : (
                      "Submit Application"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
} 