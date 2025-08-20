"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";
import ScarflowLogo from "@/assets/scarflowlogo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="fixed w-full bg-black/90 backdrop-blur-sm z-50 py-4 px-6 md:px-12">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-10 w-auto relative">
            <Image 
              src={ScarflowLogo} 
              alt="Scarflow Logo" 
              className="h-full w-auto object-contain"
              priority
            />
          </div>
          <span className="text-white font-bold text-xl">Scarflow</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-8">
          <NavLink href="/#services">Services</NavLink>
          <NavLink href="/about">About</NavLink>
          <NavLink href="/#solutions">Solutions</NavLink>
          <NavLink href="/careers">Careers</NavLink>
          <NavLink href="/contact">Contact</NavLink>
          <Link 
            href="/contact" 
            className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-5 py-2 rounded-md font-medium hover:from-cyan-600 hover:to-blue-700 transition duration-300"
          >
            Get Protected
          </Link>
        </div>

        {/* Mobile Navigation Toggle */}
        <button 
          className="md:hidden text-white text-2xl focus:outline-none" 
          onClick={toggleMenu}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden bg-black/95 absolute w-full left-0 py-4 px-6"
        >
          <div className="flex flex-col space-y-4">
            <MobileNavLink href="/#services" onClick={toggleMenu}>Services</MobileNavLink>
            <MobileNavLink href="/about" onClick={toggleMenu}>About</MobileNavLink>
            <MobileNavLink href="/#solutions" onClick={toggleMenu}>Solutions</MobileNavLink>
            <MobileNavLink href="/careers" onClick={toggleMenu}>Careers</MobileNavLink>
            <MobileNavLink href="/contact" onClick={toggleMenu}>Contact</MobileNavLink>
            <Link 
              href="/contact" 
              className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-5 py-2 rounded-md font-medium hover:from-cyan-600 hover:to-blue-700 transition duration-300 text-center"
              onClick={toggleMenu}
            >
              Get Protected
            </Link>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => {
  return (
    <Link href={href} className="text-gray-300 hover:text-white transition duration-300">
      {children}
    </Link>
  );
};

const MobileNavLink = ({ 
  href, 
  onClick, 
  children 
}: { 
  href: string; 
  onClick: () => void; 
  children: React.ReactNode 
}) => {
  return (
    <Link 
      href={href} 
      className="text-gray-300 hover:text-white transition duration-300 block py-2 text-center"
      onClick={onClick}
    >
      {children}
    </Link>
  );
};

export default Navbar; 