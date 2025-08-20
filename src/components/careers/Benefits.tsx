"use client";

import { motion } from "framer-motion";
import { FaMedkit, FaPlane, FaLaptopCode, FaGraduationCap, FaCoins, FaHeartbeat } from "react-icons/fa";

const benefits = [
  {
    id: 1,
    title: "Comprehensive Health Coverage",
    description: "Full medical, dental, and vision coverage for you and your dependents.",
    icon: <FaMedkit className="text-3xl text-cyan-500" />,
  },
  {
    id: 2,
    title: "Flexible PTO",
    description: "Take time off when you need it with our flexible paid time off policy.",
    icon: <FaPlane className="text-3xl text-cyan-500" />,
  },
  {
    id: 3,
    title: "Remote Work Options",
    description: "Work from home or our modern offices with our hybrid work model.",
    icon: <FaLaptopCode className="text-3xl text-cyan-500" />,
  },
  {
    id: 4,
    title: "Professional Development",
    description: "Annual budget for conferences, courses, and certifications.",
    icon: <FaGraduationCap className="text-3xl text-cyan-500" />,
  },
  {
    id: 5,
    title: "Competitive Compensation",
    description: "Salary packages that recognize your skills and experience.",
    icon: <FaCoins className="text-3xl text-cyan-500" />,
  },
  {
    id: 6,
    title: "Wellness Program",
    description: "Gym membership reimbursements and wellness activities.",
    icon: <FaHeartbeat className="text-3xl text-cyan-500" />,
  },
];

const Benefits = () => {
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
            Employee <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Benefits</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We believe in taking care of our team with comprehensive benefits that support your health, wealth, and growth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <BenefitCard key={benefit.id} benefit={benefit} index={index} />
          ))}
        </div>
        
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <p className="text-gray-300 text-lg font-medium">
            And many more perks to help you thrive both professionally and personally!
          </p>
        </motion.div>
      </div>
    </section>
  );
};

const BenefitCard = ({ benefit, index }: { benefit: any; index: number }) => {
  return (
    <motion.div 
      className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700 hover:border-cyan-500/50 transition-all duration-300"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.1 * index }}
      whileHover={{ y: -5 }}
    >
      <div className="mb-4">{benefit.icon}</div>
      <h3 className="text-xl font-bold mb-2 text-white">{benefit.title}</h3>
      <p className="text-gray-400">{benefit.description}</p>
    </motion.div>
  );
};

export default Benefits; 