"use client";

import Link from "next/link";
import { FaShieldAlt, FaHome } from "react-icons/fa";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center px-6 py-12">
      <motion.div 
        className="text-center max-w-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="flex justify-center mb-6">
          <FaShieldAlt className="text-6xl text-cyan-500" />
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">404</h1>
        
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white">
          Security Breach <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Detected</span>
        </h2>
        
        <p className="text-gray-400 mb-8 text-lg">
          The page you're looking for doesn't exist or has been moved to a secure location.
        </p>
        
        <Link 
          href="/"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-3 rounded-md font-medium hover:from-cyan-600 hover:to-blue-700 transition duration-300"
        >
          <FaHome /> Return to Home
        </Link>
      </motion.div>
    </div>
  );
} 