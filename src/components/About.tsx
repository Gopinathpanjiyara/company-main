"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaCheckCircle, FaArrowRight } from "react-icons/fa";

const features = [
  "24/7 Security Operations Center",
  "Advanced Threat Intelligence",
  "Certified Security Experts",
  "Rapid Incident Response",
  "Compliance Management",
  "Custom Security Solutions"
];

const About = () => {
  return (
    <section id="about" className="py-20 bg-black">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <motion.div 
            className="md:w-1/2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative">
              {/* Main image with cyber security theme */}
              <div className="relative z-10 rounded-xl overflow-hidden shadow-2xl shadow-cyan-500/20 border border-gray-800">
                <div className="aspect-[4/3] relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
                    <div className="w-full h-full bg-[url('/cyber-security.jpg')] bg-cover bg-center opacity-70"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-2xl font-bold text-white mb-2">Advanced Security Operations</h3>
                      <p className="text-gray-300">Our team monitors and protects your systems around the clock</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Background decorative elements */}
              <div className="absolute top-8 -left-8 w-full h-full border-2 border-cyan-500/30 rounded-xl -z-10"></div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full blur-2xl -z-10"></div>
            </div>
          </motion.div>

          <motion.div 
            className="md:w-1/2"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Scarflow</span>
            </h2>
            
            <p className="text-gray-300 mb-6">
              Founded in 2025, Scarflow has rapidly emerged as a leader in cybersecurity solutions, protecting businesses of all sizes from increasingly sophisticated digital threats.
            </p>
            
            <p className="text-gray-300 mb-8">
              Our team of security experts combines decades of experience with cutting-edge technology to deliver comprehensive protection that evolves alongside the threat landscape. We don't just react to threats—we anticipate them.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <motion.div 
                  key={index}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                >
                  <FaCheckCircle className="text-cyan-500 flex-shrink-0" />
                  <span className="text-gray-300">{feature}</span>
                </motion.div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-8">
              <div className="flex items-center gap-6">
                <div>
                  <div className="text-3xl font-bold text-white">500+</div>
                  <div className="text-gray-400">Clients Protected</div>
                </div>
                <div className="h-12 w-px bg-gray-700"></div>
                <div>
                  <div className="text-3xl font-bold text-white">99.9%</div>
                  <div className="text-gray-400">Threat Detection</div>
                </div>
                <div className="h-12 w-px bg-gray-700"></div>
                <div>
                  <div className="text-3xl font-bold text-white">24/7</div>
                  <div className="text-gray-400">Monitoring</div>
                </div>
              </div>
              
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="sm:ml-auto"
              >
                <Link 
                  href="/careers" 
                  className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition duration-300"
                >
                  Join Our Team <FaArrowRight className="text-sm" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About; 