"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaLock, FaShieldAlt, FaUserShield } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-b from-black to-gray-900 text-white pt-24 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-cyan-500/10 rounded-full filter blur-3xl"></div>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 z-0"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 pt-12 md:pt-20">
          <motion.div 
            className="md:w-1/2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-block mb-4 px-4 py-1 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full text-sm font-medium text-cyan-400 border border-cyan-500/30"
            >
              Next-Gen Cybersecurity Solutions
            </motion.div>
            
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
            >
              Secure Your Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Assets</span> With Confidence
            </motion.h1>
            
            <motion.p 
              className="text-gray-300 text-lg mb-8 max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7 }}
            >
              Scarflow provides enterprise-grade cybersecurity solutions to protect your business from evolving threats. Our advanced threat intelligence and proactive defense systems keep you one step ahead.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.7 }}
            >
              <Link 
                href="/#contact" 
                className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-3 rounded-md font-medium hover:from-cyan-600 hover:to-blue-700 transition duration-300 text-center"
              >
                Get Protected
              </Link>
              <Link 
                href="/#services" 
                className="border border-gray-600 text-white px-8 py-3 rounded-md font-medium hover:bg-white/10 transition duration-300 text-center"
              >
                Explore Solutions
              </Link>
            </motion.div>
            
            <motion.div 
              className="mt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.7 }}
            >
              <Link 
                href="/careers" 
                className="inline-flex items-center text-cyan-400 hover:text-cyan-300 transition duration-300 mt-4"
              >
                Join our team of security experts
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div 
            className="md:w-1/2 flex justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative w-full max-w-md aspect-square">
              {/* Shield icon with glow effect */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-cyan-500 rounded-full filter blur-3xl opacity-20 scale-150"></div>
                  <FaShieldAlt className="text-9xl text-cyan-500/90" />
                </div>
              </div>
              
              {/* Orbiting security icons */}
              <SecurityOrbit />
            </div>
          </motion.div>
        </div>
        
        {/* Trust indicators */}
        <motion.div 
          className="mt-20 mb-10 py-6 border-t border-b border-gray-800"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.7 }}
        >
          <div className="flex flex-wrap justify-center md:justify-between gap-8 items-center">
            <p className="text-gray-400 font-medium">Trusted by industry leaders:</p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-12">
              <span className="text-gray-400 font-bold text-xl">TechCorp</span>
              <span className="text-gray-400 font-bold text-xl">GlobalSec</span>
              <span className="text-gray-400 font-bold text-xl">DataShield</span>
              <span className="text-gray-400 font-bold text-xl">NetGuard</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Animated security icons orbiting around the shield
const SecurityOrbit = () => {
  return (
    <>
      <motion.div 
        className="absolute"
        animate={{ 
          rotate: 360
        }}
        transition={{ 
          duration: 20, 
          repeat: Infinity,
          ease: "linear"
        }}
        style={{
          width: '100%',
          height: '100%',
          transformOrigin: 'center'
        }}
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 p-3 rounded-full">
          <FaLock className="text-white text-xl" />
        </div>
      </motion.div>

      <motion.div 
        className="absolute"
        animate={{ 
          rotate: -360
        }}
        transition={{ 
          duration: 25, 
          repeat: Infinity,
          ease: "linear"
        }}
        style={{
          width: '100%',
          height: '100%',
          transformOrigin: 'center'
        }}
      >
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-cyan-500 p-3 rounded-full">
          <FaUserShield className="text-white text-xl" />
        </div>
      </motion.div>
    </>
  );
};

export default Hero; 