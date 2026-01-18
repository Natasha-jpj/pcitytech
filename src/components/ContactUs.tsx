"use client";

import { motion } from "framer-motion";
import { useRef, useState, useEffect } from "react";

interface ContactInfo {
  email: string;
  phone: string;
  address: string;
  social: {
    facebook: string;
    twitter: string;
    linkedin: string;
    instagram: string;
  };
}

interface SiteData {
  contact: {
    title: string;
    subtitle: string;
    contactInfo: ContactInfo;
  };
}

export default function ContactUs() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [siteData, setSiteData] = useState<SiteData | null>(null);

  // Load data from localStorage
  useEffect(() => {
    const savedData = localStorage.getItem('site-data');
    if (savedData) {
      setSiteData(JSON.parse(savedData));
    }
  }, []);

  // Listen for storage changes
  useEffect(() => {
    const handleStorageChange = () => {
      const savedData = localStorage.getItem('site-data');
      if (savedData) {
        setSiteData(JSON.parse(savedData));
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // For demo purposes, always show success
    setSubmitStatus("success");
    setIsSubmitting(false);
    
    // Reset form
    if (formRef.current) {
      formRef.current.reset();
    }
    
    // Reset status after 5 seconds
    setTimeout(() => setSubmitStatus("idle"), 5000);
  };

  // Use admin data or fallbacks
  const contactData = siteData?.contact || {
    title: "Contact Us",
    subtitle: "Get in touch with the Paradox City Group. We're here to help you transform your vision into reality.",
    contactInfo: {
      email: "info@paradoxcity.com",
      phone: "+977-9801089475",
      address: "Kathmandu, Nepal",
      social: {
        facebook: "https://facebook.com/paradoxcity",
        twitter: "https://twitter.com/paradoxcity",
        linkedin: "https://linkedin.com/company/paradoxcity",
        instagram: "https://instagram.com/paradoxcity"
      }
    }
  };

  const contactInfo = [
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: "Headquarters",
      details: [contactData.contactInfo.address]
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      title: "Phone",
      details: [contactData.contactInfo.phone]
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: "Email",
      details: [contactData.contactInfo.email]
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="contact" className="py-16 relative overflow-hidden min-h-screen">
      {/* Background Image - Same as other pages */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat bg-fixed"
          style={{ backgroundImage: "url('/about-bg.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/70 backdrop-blur-[1px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header Section */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-white mb-3"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {contactData.title}
          </motion.h2>
          <motion.p
            className="text-base text-white/80 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {contactData.subtitle}
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.h3 
              className="text-xl font-bold text-white mb-4"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Get In Touch
            </motion.h3>
            
            <motion.div 
              className="space-y-4"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {contactInfo.map((item, index) => (
                <motion.div
                  key={item.title}
                  className="flex items-start gap-3"
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.02,
                    transition: { duration: 0.2 }
                  }}
                >
                  <motion.div 
                    className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0"
                    whileHover={{ 
                      scale: 1.1,
                      backgroundColor: "rgba(59, 130, 246, 0.3)",
                      transition: { duration: 0.2 }
                    }}
                  >
                    <motion.div 
                      className="text-blue-400"
                      whileHover={{ scale: 1.2 }}
                      transition={{ duration: 0.2 }}
                    >
                      {item.icon}
                    </motion.div>
                  </motion.div>
                  <div>
                    <motion.h4 
                      className="text-base font-semibold text-white mb-1"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                    >
                      {item.title}
                    </motion.h4>
                    {item.details.map((detail, idx) => (
                      <motion.p 
                        key={idx} 
                        className="text-white/70 text-xs mb-1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.9 + index * 0.1 + idx * 0.05 }}
                      >
                        {detail}
                      </motion.p>
                    ))}
                  </div>
                </motion.div>
              ))}

              {/* Social Media Links */}
              <motion.div
                className="flex items-start gap-3 pt-4"
                variants={itemVariants}
              >
                <motion.div 
                  className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0"
                  whileHover={{ 
                    scale: 1.1,
                    backgroundColor: "rgba(59, 130, 246, 0.3)",
                    transition: { duration: 0.2 }
                  }}
                >
                  <motion.svg 
                    className="w-5 h-5 text-blue-400"
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    whileHover={{ scale: 1.2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </motion.svg>
                </motion.div>
                <div>
                  <motion.h4 
                    className="text-base font-semibold text-white mb-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 1.2 }}
                  >
                    Follow Us
                  </motion.h4>
                  <motion.div 
                    className="flex gap-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 1.3 }}
                  >
                    {Object.entries(contactData.contactInfo.social).map(([platform, url]) => (
                      <motion.a
                        key={platform}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/70 hover:text-blue-400 transition-colors duration-300"
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        {platform.charAt(0).toUpperCase() + platform.slice(1)}
                      </motion.a>
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.div 
              className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              whileHover={{ 
                boxShadow: "0 0 30px rgba(59, 130, 246, 0.1)",
                transition: { duration: 0.3 }
              }}
            >
              <motion.h3 
                className="text-xl font-bold text-white mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.0 }}
              >
                Send us a Message
              </motion.h3>
              
              <motion.form 
                ref={formRef} 
                onSubmit={handleSubmit} 
                className="space-y-4"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div 
                  className="grid grid-cols-1 md:grid-cols-2 gap-3"
                  variants={itemVariants}
                >
                  <div>
                    <motion.label 
                      htmlFor="firstName" 
                      className="block text-white text-xs font-medium mb-1"
                      whileHover={{ color: "rgba(59, 130, 246, 1)" }}
                    >
                      First Name
                    </motion.label>
                    <motion.input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      className="w-full px-3 py-2 text-sm bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-blue-400 focus:bg-white/15 transition-all duration-300"
                      placeholder="John"
                      whileFocus={{ 
                        scale: 1.02,
                        boxShadow: "0 0 10px rgba(59, 130, 246, 0.3)"
                      }}
                    />
                  </div>
                  <div>
                    <motion.label 
                      htmlFor="lastName" 
                      className="block text-white text-xs font-medium mb-1"
                      whileHover={{ color: "rgba(59, 130, 246, 1)" }}
                    >
                      Last Name
                    </motion.label>
                    <motion.input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      className="w-full px-3 py-2 text-sm bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-blue-400 focus:bg-white/15 transition-all duration-300"
                      placeholder="Doe"
                      whileFocus={{ 
                        scale: 1.02,
                        boxShadow: "0 0 10px rgba(59, 130, 246, 0.3)"
                      }}
                    />
                  </div>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <motion.label 
                    htmlFor="email" 
                    className="block text-white text-xs font-medium mb-1"
                    whileHover={{ color: "rgba(59, 130, 246, 1)" }}
                  >
                    Email Address
                  </motion.label>
                  <motion.input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-3 py-2 text-sm bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-blue-400 focus:bg-white/15 transition-all duration-300"
                    placeholder="john.doe@example.com"
                    whileFocus={{ 
                      scale: 1.02,
                      boxShadow: "0 0 10px rgba(59, 130, 246, 0.3)"
                    }}
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <motion.label 
                    htmlFor="company" 
                    className="block text-white text-xs font-medium mb-1"
                    whileHover={{ color: "rgba(59, 130, 246, 1)" }}
                  >
                    Company
                  </motion.label>
                  <motion.input
                    type="text"
                    id="company"
                    name="company"
                    className="w-full px-3 py-2 text-sm bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-blue-400 focus:bg-white/15 transition-all duration-300"
                    placeholder="Your Company Name"
                    whileFocus={{ 
                      scale: 1.02,
                      boxShadow: "0 0 10px rgba(59, 130, 246, 0.3)"
                    }}
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <motion.label 
                    htmlFor="subject" 
                    className="block text-white text-xs font-medium mb-1"
                    whileHover={{ color: "rgba(59, 130, 246, 1)" }}
                  >
                    Subject
                  </motion.label>
                  <motion.select
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-3 py-2 text-sm bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-400 focus:bg-white/15 transition-all duration-300"
                    whileFocus={{ 
                      scale: 1.02,
                      boxShadow: "0 0 10px rgba(59, 130, 246, 0.3)"
                    }}
                  >
                    <option value="" className="bg-gray-800">Select a subject</option>
                    <option value="partnership" className="bg-gray-800">Partnership Inquiry</option>
                    <option value="investment" className="bg-gray-800">Investment Opportunity</option>
                    <option value="career" className="bg-gray-800">Career Opportunities</option>
                    <option value="general" className="bg-gray-800">General Inquiry</option>
                    <option value="support" className="bg-gray-800">Technical Support</option>
                  </motion.select>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <motion.label 
                    htmlFor="message" 
                    className="block text-white text-xs font-medium mb-1"
                    whileHover={{ color: "rgba(59, 130, 246, 1)" }}
                  >
                    Message
                  </motion.label>
                  <motion.textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className="w-full px-3 py-2 text-sm bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-blue-400 focus:bg-white/15 transition-all duration-300 resize-none"
                    placeholder="Tell us about your project or inquiry..."
                    whileFocus={{ 
                      scale: 1.02,
                      boxShadow: "0 0 10px rgba(59, 130, 246, 0.3)"
                    }}
                  />
                </motion.div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                  whileHover={{ 
                    scale: isSubmitting ? 1 : 1.05,
                    boxShadow: "0 0 20px rgba(59, 130, 246, 0.4)"
                  }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
                  variants={itemVariants}
                >
                  {isSubmitting ? (
                    <motion.div 
                      className="flex items-center justify-center gap-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <motion.div 
                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      />
                      Sending Message...
                    </motion.div>
                  ) : (
                    "Send Message"
                  )}
                </motion.button>

                {/* Success/Error Message */}
                {submitStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="p-3 bg-green-500/20 border border-green-400/30 rounded-lg"
                  >
                    <p className="text-green-400 text-xs text-center">
                      Thank you! Your message has been sent successfully. We'll get back to you soon.
                    </p>
                  </motion.div>
                )}

                {submitStatus === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="p-3 bg-red-500/20 border border-red-400/30 rounded-lg"
                  >
                    <p className="text-red-400 text-xs text-center">
                      Sorry, there was an error sending your message. Please try again.
                    </p>
                  </motion.div>
                )}
              </motion.form>
            </motion.div>
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <motion.div 
            className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            whileHover={{ 
              boxShadow: "0 0 30px rgba(59, 130, 246, 0.1)",
              scale: 1.02,
              transition: { duration: 0.3 }
            }}
          >
            <motion.h3 
              className="text-xl font-bold text-white mb-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.2 }}
            >
              Ready to Start Your Next Project?
            </motion.h3>
            <motion.p 
              className="text-white/70 text-sm mb-4 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.3 }}
            >
              Join the many successful businesses that have partnered with Paradox City Group to achieve their goals.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-3 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.4 }}
            >
              <motion.button
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-all duration-300 text-sm"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 20px rgba(59, 130, 246, 0.4)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                Schedule a Call
              </motion.button>
              <motion.button
                className="bg-transparent hover:bg-white/10 text-white font-semibold py-2 px-6 rounded-lg border border-white/30 transition-all duration-300 text-sm"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 20px rgba(255, 255, 255, 0.2)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                Download Brochure
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Subtle sparkles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1 + i * 0.2 }}
            className="absolute w-0.5 h-0.5 bg-white/40 rounded-full animate-pulse"
            style={{
              top: `${20 + i * 15}%`,
              left: `${10 + i * 15}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>
    </section>
  );
}