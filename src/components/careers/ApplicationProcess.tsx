"use client";

import { motion } from "framer-motion";
import { FaFileAlt, FaComments, FaCode, FaUsers, FaHandshake, FaRocket } from "react-icons/fa";

const steps = [
  {
    id: 1,
    title: "Application Review",
    description: "Our hiring team reviews your application and resume to assess your qualifications and experience.",
    icon: <FaFileAlt className="text-3xl text-cyan-500" />,
  },
  {
    id: 2,
    title: "Initial Interview",
    description: "A 30-minute call with our recruiter to discuss your background, experience, and interest in Scarflow.",
    icon: <FaComments className="text-3xl text-cyan-500" />,
  },
  {
    id: 3,
    title: "Technical Assessment",
    description: "A role-specific technical assessment to evaluate your skills and problem-solving abilities.",
    icon: <FaCode className="text-3xl text-cyan-500" />,
  },
  {
    id: 4,
    title: "Team Interview",
    description: "Meet with potential team members and managers to assess team fit and discuss technical expertise.",
    icon: <FaUsers className="text-3xl text-cyan-500" />,
  },
  {
    id: 5,
    title: "Final Interview",
    description: "A conversation with senior leadership to discuss company culture, values, and your career goals.",
    icon: <FaHandshake className="text-3xl text-cyan-500" />,
  },
  {
    id: 6,
    title: "Offer & Onboarding",
    description: "Receive your offer and begin the onboarding process to join the Scarflow team.",
    icon: <FaRocket className="text-3xl text-cyan-500" />,
  },
];

const ApplicationProcess = () => {
  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Application <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Process</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Our hiring process is designed to be transparent, efficient, and respectful of your time. Here's what to expect:
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500 to-blue-600 transform md:-translate-x-px"></div>
          
          <div className="space-y-12 relative">
            {steps.map((step, index) => (
              <TimelineStep key={step.id} step={step} index={index} isEven={index % 2 === 0} />
            ))}
          </div>
        </div>
        
        <motion.div 
          className="mt-16 bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <h3 className="text-xl font-bold mb-4 text-white">Ready to Join Our Team?</h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            We're always looking for talented individuals who are passionate about cybersecurity and want to make a difference. Browse our open positions and apply today!
          </p>
          <a 
            href="#job-listings" 
            className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-3 rounded-md font-medium hover:from-cyan-600 hover:to-blue-700 transition duration-300"
          >
            View Open Positions
          </a>
        </motion.div>
      </div>
    </section>
  );
};

const TimelineStep = ({ step, index, isEven }: { step: any; index: number; isEven: boolean }) => {
  return (
    <motion.div 
      className="flex flex-col md:flex-row items-start relative"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.1 * index }}
    >
      {/* Timeline dot */}
      <div className="absolute left-4 md:left-1/2 w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full transform -translate-x-1/2 flex items-center justify-center">
        <span className="text-white font-bold">{step.id}</span>
      </div>
      
      {/* Content */}
      <div className={`md:w-1/2 ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto'} pl-16 md:pl-0`}>
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700">
          <div className="flex items-center gap-4 mb-4 md:hidden">
            {step.icon}
            <h3 className="text-xl font-bold text-white">{step.title}</h3>
          </div>
          <div className="hidden md:flex md:items-center md:gap-4 mb-4 md:justify-end">
            {isEven ? (
              <>
                <h3 className="text-xl font-bold text-white">{step.title}</h3>
                {step.icon}
              </>
            ) : (
              <>
                {step.icon}
                <h3 className="text-xl font-bold text-white">{step.title}</h3>
              </>
            )}
          </div>
          <p className="text-gray-400">{step.description}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default ApplicationProcess; 