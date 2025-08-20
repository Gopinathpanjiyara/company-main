"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaMapMarkerAlt, FaClock, FaChevronRight, FaFilter, FaSpinner } from "react-icons/fa";
import { getAllJobs, getJobDepartments, getJobLocations, getJobTypes } from "@/db/jobService";
import { Job } from "@/types/job";

const JobListings = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [departments, setDepartments] = useState<string[]>(["All"]);
  const [locations, setLocations] = useState<string[]>(["All"]);
  const [jobTypes, setJobTypes] = useState<string[]>(["All"]);
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        // Fetch jobs and filter options
        const [jobsData, departmentsData, locationsData, typesData] = await Promise.all([
          getAllJobs(),
          getJobDepartments(),
          getJobLocations(),
          getJobTypes()
        ]);
        
        setJobs(jobsData);
        setDepartments(departmentsData);
        setLocations(locationsData);
        setJobTypes(typesData);
      } catch (err) {
        console.error("Error fetching job data:", err);
        setError("Failed to load job listings. Please try again later.");
      } finally {
        setLoading(false);
      }
    }
    
    fetchData();
  }, []);

  const filteredJobs = jobs.filter(job => {
    return (
      (selectedDepartment === "All" || job.department === selectedDepartment) &&
      (selectedLocation === "All" || job.location === selectedLocation) &&
      (selectedType === "All" || job.type === selectedType)
    );
  });

  const toggleFilters = () => {
    setShowFilters(!showFilters);
  };

  if (error) {
    return (
      <section id="job-listings" className="py-20 bg-gray-900">
        <div className="container mx-auto px-6 md:px-12">
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700 text-center">
            <p className="text-red-400 text-lg">{error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="mt-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-2 rounded-md font-medium hover:from-cyan-600 hover:to-blue-700 transition duration-300"
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="job-listings" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Open <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Positions</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Join our team of security experts and help us protect businesses from evolving digital threats.
          </p>
        </motion.div>

        {/* Mobile Filter Toggle */}
        <div className="md:hidden mb-6">
          <button 
            onClick={toggleFilters}
            className="w-full flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 transition-colors duration-300 text-white py-3 px-4 rounded-lg"
          >
            <FaFilter /> {showFilters ? "Hide Filters" : "Show Filters"}
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters */}
          <motion.div 
            className={`md:w-1/4 ${showFilters ? 'block' : 'hidden'} md:block`}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700 sticky top-24">
              <h3 className="text-xl font-bold mb-6 text-white">Filters</h3>
              
              <div className="mb-6">
                <h4 className="text-white font-medium mb-3">Department</h4>
                <div className="space-y-2">
                  {departments.map((department) => (
                    <button
                      key={department}
                      onClick={() => setSelectedDepartment(department)}
                      className={`block w-full text-left px-3 py-2 rounded-md transition-colors duration-300 ${
                        selectedDepartment === department
                          ? "bg-cyan-500/20 text-cyan-400 border-l-2 border-cyan-500"
                          : "text-gray-400 hover:bg-gray-700"
                      }`}
                    >
                      {department}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="mb-6">
                <h4 className="text-white font-medium mb-3">Location</h4>
                <div className="space-y-2">
                  {locations.map((location) => (
                    <button
                      key={location}
                      onClick={() => setSelectedLocation(location)}
                      className={`block w-full text-left px-3 py-2 rounded-md transition-colors duration-300 ${
                        selectedLocation === location
                          ? "bg-cyan-500/20 text-cyan-400 border-l-2 border-cyan-500"
                          : "text-gray-400 hover:bg-gray-700"
                      }`}
                    >
                      {location}
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-white font-medium mb-3">Job Type</h4>
                <div className="space-y-2">
                  {jobTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => setSelectedType(type)}
                      className={`block w-full text-left px-3 py-2 rounded-md transition-colors duration-300 ${
                        selectedType === type
                          ? "bg-cyan-500/20 text-cyan-400 border-l-2 border-cyan-500"
                          : "text-gray-400 hover:bg-gray-700"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Job Listings */}
          <motion.div 
            className="md:w-3/4"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {loading ? (
              <div className="flex justify-center items-center h-64">
                <FaSpinner className="animate-spin text-4xl text-cyan-500" />
              </div>
            ) : filteredJobs.length > 0 ? (
              <div className="space-y-6">
                {filteredJobs.map((job, index) => (
                  <JobCard key={job.id} job={job} index={index} />
                ))}
              </div>
            ) : (
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700 text-center">
                <p className="text-gray-400 text-lg">No jobs match your current filters. Please try different filter options.</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const JobCard = ({ job, index }: { job: Job; index: number }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div 
      className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border border-gray-700 overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.1 * index }}
    >
      <div 
        className="p-6 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-white">{job.title}</h3>
            <p className="text-cyan-400">{job.department}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-1 text-sm text-gray-400">
              <FaMapMarkerAlt /> {job.location}
            </span>
            <span className="inline-flex items-center gap-1 text-sm text-gray-400">
              <FaClock /> {job.type}
            </span>
          </div>
        </div>
      </div>
      
      {isExpanded && (
        <div className="p-6 pt-0 border-t border-gray-700 mt-4">
          <p className="text-gray-300 mb-4">{job.description}</p>
          
          <h4 className="text-white font-medium mb-2">Requirements:</h4>
          <ul className="list-disc list-inside text-gray-400 mb-6 space-y-1">
            {job.requirements.map((requirement, i) => (
              <li key={i}>{requirement}</li>
            ))}
          </ul>
          
          <Link 
            href={`/careers/job/${job.id}`} 
            className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-2 rounded-md font-medium hover:from-cyan-600 hover:to-blue-700 transition duration-300"
          >
            Apply Now <FaChevronRight className="text-sm" />
          </Link>
        </div>
      )}
    </motion.div>
  );
};

export default JobListings; 