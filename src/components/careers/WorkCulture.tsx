"use client";

import { motion } from "framer-motion";
import { FaLightbulb, FaHandshake, FaChartLine, FaLock, FaGraduationCap, FaBalanceScale } from "react-icons/fa";

const values = [
  {
    id: 1,
    title: "Innovation",
    description: "We constantly push boundaries to stay ahead of emerging threats and develop cutting-edge security solutions.",
    icon: <FaLightbulb className="text-3xl text-cyan-500" />,
  },
  {
    id: 2,
    title: "Collaboration",
    description: "We believe in the power of teamwork and knowledge sharing to solve complex security challenges.",
    icon: <FaHandshake className="text-3xl text-cyan-500" />,
  },
  {
    id: 3,
    title: "Excellence",
    description: "We hold ourselves to the highest standards in everything we do, from code quality to client interactions.",
    icon: <FaChartLine className="text-3xl text-cyan-500" />,
  },
  {
    id: 4,
    title: "Integrity",
    description: "We operate with transparency and honesty, building trust with our clients and within our team.",
    icon: <FaBalanceScale className="text-3xl text-cyan-500" />,
  },
  {
    id: 5,
    title: "Security",
    description: "We practice what we preach, maintaining rigorous security standards in our own operations.",
    icon: <FaLock className="text-3xl text-cyan-500" />,
  },
  {
    id: 6,
    title: "Growth",
    description: "We invest in continuous learning and professional development for all team members.",
    icon: <FaGraduationCap className="text-3xl text-cyan-500" />,
  },
];

const WorkCulture = () => {
  return (
    <section id="work-culture" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Culture</span> and Values
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            At Scarflow, we foster a culture of innovation, collaboration, and continuous growth. Our values guide everything we do.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <ValueCard key={value.id} value={value} index={index} />
          ))}
        </div>
        
        <motion.div 
          className="mt-16 bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="md:w-1/3">
              <div className="aspect-square bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl flex items-center justify-center">
                <div className="text-7xl text-cyan-500">S</div>
              </div>
            </div>
            <div className="md:w-2/3">
              <h3 className="text-2xl font-bold mb-4 text-white">A Word from Our CEO</h3>
              <p className="text-gray-300 mb-4">
                "At Scarflow, we're building more than just a cybersecurity company. We're creating a community of dedicated professionals who are passionate about protecting digital assets and making the online world safer for everyone. We value diverse perspectives, innovative thinking, and a relentless commitment to excellence."
              </p>
              <p className="text-gray-300">
                "If you're looking for a workplace where your contributions matter, where you can grow professionally, and where you can make a real impact in the fight against cyber threats, Scarflow is the place for you."
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-500 font-bold">
                  RH
                </div>
                <div>
                  <p className="font-medium text-white">Raj Hans</p>
                  <p className="text-gray-400 text-sm">CEO & Founder, Scarflow</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ValueCard = ({ value, index }: { value: any; index: number }) => {
  return (
    <motion.div 
      className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700 hover:border-cyan-500/50 transition-all duration-300"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.1 * index }}
      whileHover={{ y: -5 }}
    >
      <div className="mb-6">{value.icon}</div>
      <h3 className="text-xl font-bold mb-3 text-white">{value.title}</h3>
      <p className="text-gray-400">{value.description}</p>
    </motion.div>
  );
};

export default WorkCulture; 