"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

const solutions = [
  {
    id: 1,
    title: "Enterprise Security",
    description: "Comprehensive security solutions for large organizations with complex infrastructure and sensitive data.",
    image: "/enterprise-security.jpg",
    link: "/#contact",
  },
  {
    id: 2,
    title: "SMB Protection",
    description: "Right-sized security solutions for small and medium businesses to protect against threats without breaking the budget.",
    image: "/smb-protection.jpg",
    link: "/#contact",
  },
  {
    id: 3,
    title: "Government & Defense",
    description: "Specialized security solutions for government agencies and defense contractors with strict compliance requirements.",
    image: "/government-defense.jpg",
    link: "/#contact",
  }
];

const Solutions = () => {
  return (
    <section id="solutions" className="py-20 bg-black">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Tailored <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Solutions</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Security solutions designed for your specific industry and organizational needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <SolutionCard key={solution.id} solution={solution} index={index} />
          ))}
        </div>
        
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <p className="text-gray-400 mb-6">
            Don't see a solution that fits your specific needs? Our security experts can create a custom security plan for your organization.
          </p>
          <Link 
            href="/#contact" 
            className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-3 rounded-md font-medium hover:from-cyan-600 hover:to-blue-700 transition duration-300"
          >
            Request Custom Solution <FaArrowRight />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

const SolutionCard = ({ solution, index }: { solution: any; index: number }) => {
  return (
    <motion.div 
      className="group relative overflow-hidden rounded-xl"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 0.1 * index }}
    >
      {/* Real image with gradient overlay */}
      <div className="aspect-[3/4] relative">
        <Image
          src={solution.image}
          alt={solution.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>
      </div>
      
      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <h3 className="text-xl font-bold mb-2 text-white">{solution.title}</h3>
        <p className="text-gray-300 mb-4">{solution.description}</p>
        <Link 
          href={solution.link} 
          className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition duration-300"
        >
          Learn More <FaArrowRight className="text-sm" />
        </Link>
      </div>
    </motion.div>
  );
};

export default Solutions; 