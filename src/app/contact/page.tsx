import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import { motion } from "framer-motion";

export const metadata: Metadata = {
  title: "Contact Us | Scarflow",
  description: "Get in touch with our cybersecurity experts. We're here to help protect your business from evolving digital threats.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Scarflow Cybersecurity Experts",
    description: "Reach out to Scarflow's security team for consultation on how we can help protect your business from cyber threats.",
  },
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="pt-24 pb-20 bg-gradient-to-b from-black to-gray-900">
          <div className="container mx-auto px-6 md:px-12">
            <div className="text-center mb-16">
              <h1 className="text-3xl md:text-5xl font-bold mb-4 text-white">
                Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Touch</span>
              </h1>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Ready to secure your digital assets? Contact our team of security experts today for a consultation.
              </p>
            </div>
            
            <div className="flex flex-col lg:flex-row gap-12">
              <div className="lg:w-1/2">
                <ContactInfo />
              </div>
              
              <div className="lg:w-1/2">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
} 