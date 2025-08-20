"use client";

import { motion } from "framer-motion";
import { 
  FaShieldAlt, 
  FaLock, 
  FaCode, 
  FaServer, 
  FaUserShield, 
  FaCloudUploadAlt 
} from "react-icons/fa";

const services = [
  {
    id: 1,
    title: "Threat Detection & Response",
    description: "Advanced threat detection systems with 24/7 monitoring and rapid incident response to neutralize threats before they impact your business.",
    icon: <FaShieldAlt className="text-4xl text-cyan-500" />,
  },
  {
    id: 2,
    title: "Penetration Testing",
    description: "Comprehensive security assessments to identify vulnerabilities in your systems before malicious actors can exploit them.",
    icon: <FaLock className="text-4xl text-cyan-500" />,
  },
  {
    id: 3,
    title: "Secure Code Review",
    description: "Expert analysis of your application code to identify security flaws and implement best practices for secure development.",
    icon: <FaCode className="text-4xl text-cyan-500" />,
  },
  {
    id: 4,
    title: "Infrastructure Security",
    description: "Hardening of network infrastructure and servers against attacks with advanced firewall configurations and security protocols.",
    icon: <FaServer className="text-4xl text-cyan-500" />,
  },
  {
    id: 5,
    title: "Security Training",
    description: "Comprehensive training programs to educate your team on security best practices and threat awareness.",
    icon: <FaUserShield className="text-4xl text-cyan-500" />,
  },
  {
    id: 6,
    title: "Cloud Security",
    description: "Specialized security solutions for cloud environments ensuring your data remains protected across all platforms.",
    icon: <FaCloudUploadAlt className="text-4xl text-cyan-500" />,
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-4 text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Security</span> Services
          </motion.h2>
          <motion.p 
            className="text-gray-400 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Comprehensive cybersecurity solutions tailored to protect your business from evolving digital threats
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ServiceCard = ({ service, index }: { service: any; index: number }) => {
  return (
    <motion.div 
      className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700 hover:border-cyan-500/50 transition-all duration-300 group"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.1 * index }}
      whileHover={{ y: -5 }}
    >
      <div className="mb-6">{service.icon}</div>
      <h3 className="text-xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors duration-300">{service.title}</h3>
      <p className="text-gray-400">{service.description}</p>
    </motion.div>
  );
};

export default Services; 