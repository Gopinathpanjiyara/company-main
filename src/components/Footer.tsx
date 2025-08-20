import Link from "next/link";
import Image from "next/image";
import { FaTwitter, FaLinkedinIn, FaGithub, FaFacebookF } from "react-icons/fa";
import ScarflowLogo from "@/assets/scarflowlogo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-6 md:px-12 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="h-12 w-auto relative">
                <Image 
                  src={ScarflowLogo} 
                  alt="Scarflow Logo" 
                  className="h-full w-auto object-contain"
                />
              </div>
              <span className="text-white font-bold text-xl">Scarflow</span>
            </Link>
            <p className="text-gray-400 mb-6">
              Providing enterprise-grade cybersecurity solutions to protect your business from evolving digital threats.
            </p>
            <div className="flex gap-4">
              <SocialLink href="https://x.com/scarflow_in" icon={<FaTwitter />} />
              <SocialLink href="https://www.linkedin.com/company/scarflow/" icon={<FaLinkedinIn />} />
              <SocialLink href="https://github.com" icon={<FaGithub />} />
              <SocialLink href="https://facebook.com" icon={<FaFacebookF />} />
            </div>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <FooterLink href="/#services">Services</FooterLink>
              <FooterLink href="/about">About Us</FooterLink>
              <FooterLink href="/contact">Contact</FooterLink>
              <FooterLink href="/careers">Careers</FooterLink>
              <FooterLink href="/privacy">Privacy Policy</FooterLink>
              <FooterLink href="/terms">Terms of Service</FooterLink>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-6">Services</h3>
            <ul className="space-y-3">
              <FooterLink href="/#services">Threat Detection</FooterLink>
              <FooterLink href="/#services">Penetration Testing</FooterLink>
              <FooterLink href="/#services">Secure Code Review</FooterLink>
              <FooterLink href="/#services">Infrastructure Security</FooterLink>
              <FooterLink href="/#services">Security Training</FooterLink>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-6">Contact Us</h3>
            <address className="not-italic text-gray-400 space-y-3">
              <p>123 Security Avenue</p>
              <p>Cyber City, CS 54321</p>
              <p>support@scarflow.in</p>
              <p>+91 73709 08539</p>
            </address>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {currentYear} Scarflow Security. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-gray-500 text-sm hover:text-white transition duration-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-500 text-sm hover:text-white transition duration-300">
              Terms of Service
            </Link>
            <Link href="/site-map" className="text-gray-500 text-sm hover:text-white transition duration-300">
              Site Map
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialLink = ({ href, icon }: { href: string; icon: React.ReactNode }) => {
  return (
    <a 
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-gray-800 hover:bg-cyan-500 transition-colors duration-300 w-10 h-10 rounded-full flex items-center justify-center"
    >
      {icon}
    </a>
  );
};

const FooterLink = ({ href, children }: { href: string; children: React.ReactNode }) => {
  return (
    <li>
      <Link 
        href={href} 
        className="text-gray-400 hover:text-cyan-400 transition duration-300"
      >
        {children}
      </Link>
    </li>
  );
};

export default Footer; 