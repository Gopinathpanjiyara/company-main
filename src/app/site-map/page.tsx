import type { Metadata } from "next";
import Link from "next/link";
import { FaArrowRight, FaHome, FaInfoCircle, FaBriefcase, FaEnvelope, FaShieldAlt } from "react-icons/fa";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Site Map | Scarflow",
  description: "Navigate through all pages of the Scarflow website. Find cybersecurity services, careers, contact information, and more.",
  alternates: {
    canonical: "/site-map",
  },
};

export default function SiteMapPage() {
  const siteStructure = [
    {
      title: "Main Pages",
      icon: <FaHome className="text-cyan-500" />,
      pages: [
        { name: "Home", url: "/", description: "Welcome to Scarflow - Enterprise cybersecurity solutions" },
        { name: "About Us", url: "/about", description: "Learn about our mission, values, and team" },
        { name: "Contact", url: "/contact", description: "Get in touch with our security experts" },
      ]
    },
    {
      title: "Services",
      icon: <FaShieldAlt className="text-cyan-500" />,
      pages: [
        { name: "Services Overview", url: "/#services", description: "Comprehensive cybersecurity services" },
        { name: "Solutions", url: "/#solutions", description: "Security solutions for your business" },
      ]
    },
    {
      title: "Careers",
      icon: <FaBriefcase className="text-cyan-500" />,
      pages: [
        { name: "Careers Home", url: "/careers", description: "Join our cybersecurity team" },
        { name: "Job Listings", url: "/careers#jobs", description: "Browse available positions" },
        { name: "Application Process", url: "/careers#process", description: "How to apply for positions" },
        { name: "Benefits", url: "/careers#benefits", description: "Employee benefits and perks" },
        { name: "Work Culture", url: "/careers#culture", description: "Our company culture and values" },
      ]
    },
    {
      title: "Legal & Information",
      icon: <FaInfoCircle className="text-cyan-500" />,
      pages: [
        { name: "Privacy Policy", url: "/privacy", description: "How we protect your data" },
        { name: "Terms of Service", url: "/terms", description: "Terms and conditions of use" },
        { name: "Site Map", url: "/site-map", description: "Complete site navigation" },
      ]
    },
    {
      title: "Contact & Support",
      icon: <FaEnvelope className="text-cyan-500" />,
      pages: [
        { name: "Contact Form", url: "/contact#form", description: "Send us a message" },
        { name: "Contact Information", url: "/contact#info", description: "Our contact details" },
        { name: "Support Email", url: "mailto:support@scarflow.in", description: "Email us for support", external: true },
        { name: "HR Email", url: "mailto:hr@scarflow.in", description: "Contact HR for careers", external: true },
      ]
    }
  ];

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16 bg-black min-h-screen">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Site <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Map</span>
              </h1>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Navigate through all pages of the Scarflow website. Find cybersecurity services, careers, contact information, and more.
              </p>
            </div>

            {/* Sitemap Structure */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {siteStructure.map((section, sectionIndex) => (
                <div 
                  key={sectionIndex}
                  className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700"
                >
                  <div className="flex items-center gap-3 mb-6">
                    {section.icon}
                    <h2 className="text-xl font-bold text-white">{section.title}</h2>
                  </div>
                  
                  <div className="space-y-4">
                    {section.pages.map((page, pageIndex) => (
                      <div key={pageIndex} className="group">
                        {page.external ? (
                          <a
                            href={page.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-3 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 transition-all duration-300 group"
                          >
                            <div className="flex-1">
                              <h3 className="font-medium text-white group-hover:text-cyan-400 transition-colors">
                                {page.name}
                              </h3>
                              <p className="text-sm text-gray-400 mt-1">{page.description}</p>
                            </div>
                            <FaArrowRight className="text-gray-500 group-hover:text-cyan-400 transition-colors" />
                          </a>
                        ) : (
                          <Link
                            href={page.url}
                            className="flex items-center justify-between p-3 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 transition-all duration-300 group"
                          >
                            <div className="flex-1">
                              <h3 className="font-medium text-white group-hover:text-cyan-400 transition-colors">
                                {page.name}
                              </h3>
                              <p className="text-sm text-gray-400 mt-1">{page.description}</p>
                            </div>
                            <FaArrowRight className="text-gray-500 group-hover:text-cyan-400 transition-colors" />
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Information */}
            <div className="mt-16 bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6">About This Site Map</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Quick Navigation</h3>
                  <p className="text-gray-300 mb-4">
                    Use this site map to quickly find the information you're looking for. All pages are organized by category for easy navigation.
                  </p>
                  <ul className="text-gray-300 space-y-2">
                    <li>• Main pages for general information</li>
                    <li>• Services and solutions we offer</li>
                    <li>• Career opportunities and application process</li>
                    <li>• Legal documents and policies</li>
                    <li>• Contact information and support</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Contact Information</h3>
                  <div className="space-y-3 text-gray-300">
                    <p><strong>General Support:</strong> support@scarflow.in</p>
                    <p><strong>HR & Careers:</strong> hr@scarflow.in</p>
                    <p><strong>Phone:</strong> +91 73709 08539</p>
                    <p><strong>Address:</strong> 123 Security Avenue, Cyber City, CS 54321</p>
                  </div>
                </div>
              </div>
            </div>

            {/* XML Sitemap Link */}
            <div className="mt-8 text-center">
              <p className="text-gray-400 mb-4">
                For search engines and developers, our XML sitemap is available at:
              </p>
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                /sitemap.xml <FaArrowRight />
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
} 