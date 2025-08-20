import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service | Scarflow",
  description: "Read Scarflow's terms of service to understand the rules and conditions for using our website and cybersecurity services.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsOfService() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16 bg-black min-h-screen">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Terms of Service
              </h1>
              <p className="text-gray-400 mb-8">
                Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>

              <div className="prose prose-invert max-w-none">
                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
                  <p className="text-gray-300 mb-4">
                    By accessing and using the Scarflow website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-white mb-4">2. Description of Service</h2>
                  <p className="text-gray-300 mb-4">
                    Scarflow provides cybersecurity services including but not limited to:
                  </p>
                  <ul className="list-disc list-inside text-gray-300 mb-4 space-y-2">
                    <li>Threat detection and monitoring</li>
                    <li>Penetration testing and vulnerability assessments</li>
                    <li>Secure code review and application security</li>
                    <li>Infrastructure security consulting</li>
                    <li>Security training and awareness programs</li>
                    <li>Incident response and forensics</li>
                  </ul>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-white mb-4">3. Use License</h2>
                  <p className="text-gray-300 mb-4">
                    Permission is granted to temporarily download one copy of the materials (information or software) on Scarflow's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                  </p>
                  <ul className="list-disc list-inside text-gray-300 mb-4 space-y-2">
                    <li>Modify or copy the materials</li>
                    <li>Use the materials for any commercial purpose or for any public display</li>
                    <li>Attempt to reverse engineer any software contained on the website</li>
                    <li>Remove any copyright or other proprietary notations from the materials</li>
                    <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
                  </ul>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-white mb-4">4. User Conduct</h2>
                  <p className="text-gray-300 mb-4">
                    You agree not to use the service to:
                  </p>
                  <ul className="list-disc list-inside text-gray-300 mb-4 space-y-2">
                    <li>Violate any applicable laws or regulations</li>
                    <li>Infringe upon the rights of others</li>
                    <li>Transmit harmful, offensive, or inappropriate content</li>
                    <li>Attempt to gain unauthorized access to our systems</li>
                    <li>Interfere with or disrupt the service</li>
                    <li>Use the service for any illegal or unauthorized purpose</li>
                  </ul>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-white mb-4">5. Intellectual Property Rights</h2>
                  <p className="text-gray-300 mb-4">
                    The content on this website, including but not limited to text, graphics, logos, images, and software, is the property of Scarflow and is protected by copyright and other intellectual property laws.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-white mb-4">6. Privacy Policy</h2>
                  <p className="text-gray-300 mb-4">
                    Your privacy is important to us. Please review our Privacy Policy, which also governs your use of the service, to understand our practices.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-white mb-4">7. Disclaimers</h2>
                  <p className="text-gray-300 mb-4">
                    The materials on Scarflow's website are provided on an 'as is' basis. Scarflow makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-white mb-4">8. Limitations</h2>
                  <p className="text-gray-300 mb-4">
                    In no event shall Scarflow or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Scarflow's website, even if Scarflow or a Scarflow authorized representative has been notified orally or in writing of the possibility of such damage.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-white mb-4">9. Accuracy of Materials</h2>
                  <p className="text-gray-300 mb-4">
                    The materials appearing on Scarflow's website could include technical, typographical, or photographic errors. Scarflow does not warrant that any of the materials on its website are accurate, complete, or current. Scarflow may make changes to the materials contained on its website at any time without notice.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-white mb-4">10. Links</h2>
                  <p className="text-gray-300 mb-4">
                    Scarflow has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Scarflow of the site. Use of any such linked website is at the user's own risk.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-white mb-4">11. Modifications</h2>
                  <p className="text-gray-300 mb-4">
                    Scarflow may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these Terms of Service.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-white mb-4">12. Governing Law</h2>
                  <p className="text-gray-300 mb-4">
                    These terms and conditions are governed by and construed in accordance with the laws and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-white mb-4">13. Severability</h2>
                  <p className="text-gray-300 mb-4">
                    If any provision of these Terms of Service is found to be unenforceable or invalid, that provision will be limited or eliminated to the minimum extent necessary so that the Terms of Service will otherwise remain in full force and effect and enforceable.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-white mb-4">14. Contact Information</h2>
                  <p className="text-gray-300 mb-4">
                    If you have any questions about these Terms of Service, please contact us:
                  </p>
                  <div className="bg-gray-800 p-4 rounded-lg">
                    <p className="text-gray-300">
                      <strong>Email:</strong> support@scarflow.in<br />
                      <strong>Phone:</strong> +91 73709 08539<br />
                      <strong>Address:</strong> 123 Security Avenue, Cyber City, CS 54321
                    </p>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
} 