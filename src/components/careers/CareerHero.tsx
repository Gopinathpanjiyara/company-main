"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaUsers, FaArrowDown } from "react-icons/fa";

const CareerHero = () => {
  return (
    <section className="relative min-h-[80vh] bg-gradient-to-b from-black to-gray-900 text-white pt-24 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-cyan-500/10 rounded-full filter blur-3xl"></div>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 z-0"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col items-center justify-center text-center pt-12 md:pt-20">
          <motion.div 
            className="mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full text-sm font-medium text-cyan-400 border border-cyan-500/30">
              Join Our Team
            </span>
          </motion.div>
          
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            Build Your Career in <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Cybersecurity</span>
          </motion.h1>
          
          <motion.p 
            className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
          >
            Join our team of security experts and help protect businesses from evolving digital threats. We're looking for passionate individuals who want to make a difference in the cybersecurity landscape.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
          >
            <Link 
              href="#job-listings" 
              className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-3 rounded-md font-medium hover:from-cyan-600 hover:to-blue-700 transition duration-300 text-center"
            >
              View Open Positions
            </Link>
            <Link 
              href="#work-culture" 
              className="border border-gray-600 text-white px-8 py-3 rounded-md font-medium hover:bg-white/10 transition duration-300 text-center flex items-center justify-center gap-2"
            >
              Learn About Our Culture <FaArrowDown className="text-sm" />
            </Link>
          </motion.div>
          
          <motion.div
            className="mt-16 flex items-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.7 }}
          >
            <div className="flex -space-x-4">
              <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center text-white">
                <FaUsers />
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white">
                S
              </div>
              <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white">
                C
              </div>
            </div>
            <p className="text-gray-400">Join our team of <span className="text-white font-medium">50+ security experts</span></p>
          </motion.div>
        </div>
      </div>
      
      {/* Bottom wave decoration */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full">
          <path 
            fill="#111827" 
            fillOpacity="1" 
            d="M0,128L48,144C96,160,192,192,288,186.7C384,181,480,139,576,138.7C672,139,768,181,864,181.3C960,181,1056,139,1152,133.3C1248,128,1344,160,1392,176L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </div>
    </section>
  );
};

export default CareerHero; 