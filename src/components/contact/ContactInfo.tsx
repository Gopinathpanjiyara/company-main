"use client";

import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const ContactInfo = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7 }}
      className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700 h-full"
    >
      <h3 className="text-2xl font-bold mb-6 text-white">Contact Information</h3>
      
      <div className="space-y-6">
        <div className="flex items-start gap-4">
          <div className="bg-cyan-500/20 p-3 rounded-lg">
            <FaEnvelope className="text-cyan-500 text-xl" />
          </div>
          <div>
            <h4 className="font-medium text-white mb-1">Email</h4>
            <p className="text-gray-400">support@scarflow.in</p>
            <p className="text-gray-400">hr@scarflow.in</p>
          </div>
        </div>
        
        <div className="flex items-start gap-4">
          <div className="bg-cyan-500/20 p-3 rounded-lg">
            <FaPhone className="text-cyan-500 text-xl" />
          </div>
          <div>
            <h4 className="font-medium text-white mb-1">Phone</h4>
            <p className="text-gray-400">+91 73709 08539</p>
          </div>
        </div>
        
        <div className="flex items-start gap-4">
          <div className="bg-cyan-500/20 p-3 rounded-lg">
            <FaMapMarkerAlt className="text-cyan-500 text-xl" />
          </div>
          <div>
            <h4 className="font-medium text-white mb-1">Office</h4>
            <p className="text-gray-400">123 Security Avenue</p>
            <p className="text-gray-400">Cyber City, CS 54321</p>
          </div>
        </div>
      </div>
      
      <div className="mt-12">
        <h4 className="text-xl font-bold mb-4 text-white">Our Hours</h4>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-400">Monday - Friday:</span>
            <span className="text-white">9:00 AM - 6:00 PM</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Saturday:</span>
            <span className="text-white">10:00 AM - 4:00 PM</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Sunday:</span>
            <span className="text-white">Closed</span>
          </div>
        </div>
        <p className="mt-4 text-cyan-400">
          * 24/7 Emergency Support Available
        </p>
      </div>
    </motion.div>
  );
};

export default ContactInfo; 