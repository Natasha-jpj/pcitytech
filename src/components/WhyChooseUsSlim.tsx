"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface WhyChooseUsData {
  title: string;
  subtitle: string;
  commitment: {
    title: string;
    content: string[];
  };
  features: string[];
}

interface SiteData {
  whyChooseUs: WhyChooseUsData;
}

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, margin: "-100px" });
  const [isMobile, setIsMobile] = useState(false);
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

  // Check if mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Use admin data or fallbacks
  const whyChooseUsData = siteData?.whyChooseUs || {
    title: "Why Choose Paradox City",
    subtitle: "Where commitment meets excellence, creating partnerships that drive sustainable success",
    commitment: {
      title: "Our Commitment",
      content: [
        "At Paradox City, we don't just deliver projects—we build partnerships. Our approach combines deep industry expertise with innovative thinking to create solutions that not only meet but exceed your expectations.",
        "From rapid prototyping to full-scale implementation, we maintain transparent communication and agile methodologies to ensure your vision becomes reality efficiently and effectively."
      ]
    },
    features: [
      "End-to-end project ownership and accountability",
      "Agile methodology with rapid iteration cycles",
      "Deep local expertise with global standards",
      "Transparent pricing and clear deliverables",
      "Dedicated project teams with senior oversight",
      "Continuous innovation and technology adoption"
    ]
  };

  return (
    <section 
      id="why-choose-us" 
      ref={sectionRef}
      className="py-16 md:py-24 relative overflow-hidden min-h-screen"
    >
      {/* Background Image - Same as About */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: "url('/about-bg.jpg')",
            backgroundAttachment: isMobile ? 'scroll' : 'fixed'
          }}
        />
        <div className="absolute inset-0 bg-black/70 backdrop-blur-[1px]" />
      </div>

      <div className="container-xxl relative z-10 px-4 md:px-0">
        {/* Main content - Full width on mobile, with margin on desktop */}
        <div className={isMobile ? 'w-full' : 'max-w-2xl mr-auto'}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 md:space-y-8"
          >
            {/* Elegant Header - Same as About */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-white mb-3 drop-shadow">
                {whyChooseUsData.title}
              </h2>
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-white/80 text-xs md:text-sm leading-relaxed max-w-xl"
              >
                {whyChooseUsData.subtitle}
              </motion.p>
            </motion.div>

            {/* Content Section */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-4"
            >
              <motion.h3 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="text-lg font-semibold text-white md:text-base"
              >
                {whyChooseUsData.commitment.title}
              </motion.h3>
              
              <div className="space-y-3">
                {whyChooseUsData.commitment.content.map((paragraph, index) => (
                  <motion.p 
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                    className="text-white/90 text-sm leading-relaxed md:text-xs"
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>
            </motion.div>

            {/* Key Features */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="space-y-4 pt-4"
            >
              <motion.h3 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.1 }}
                className="text-lg font-semibold text-white md:text-base"
              >
                What Sets Us Apart
              </motion.h3>
              
              <div className="space-y-3">
                {whyChooseUsData.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 1.2 + index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-1.5 h-1.5 bg-blue-300 rounded-full mt-2 flex-shrink-0" />
                    <p className="text-white/80 text-sm leading-relaxed md:text-xs">{feature}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Simple Button - Same as About */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.8 }}
              className="pt-4"
            >
              <a 
                href="#contact" 
                className="inline-flex items-center gap-2 bg-white text-gray-900 px-5 py-3 rounded-lg font-medium text-sm hover:bg-gray-100 transition-all duration-300 hover:scale-105 w-full justify-center sm:w-auto md:py-2.5"
              >
                <span>Start Your Project</span>
                <span>→</span>
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Zigzag Photo Gallery - Different layout for mobile vs desktop */}
        {!isMobile ? (
          // Desktop Layout
          <motion.div 
            className="absolute top-1/2 right-8 transform -translate-y-1/2 z-20 space-y-4"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
          >
            {/* Row 1: Large - Small - Large */}
            <div className="flex gap-3 items-end">
              <motion.div
                className="relative group"
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <img 
                  src="/1a.jpg" 
                  alt="Our Events"
                  className="w-24 h-32 object-cover rounded-lg shadow-xl border border-white/20 group-hover:border-white/40 transition-all duration-300"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 rounded-lg transition-all duration-300" />
              </motion.div>

              <motion.div
                className="relative group"
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <img 
                  src="/why-choose-2.jpg" 
                  alt="Our Innovation"
                  className="w-16 h-20 object-cover rounded-lg shadow-xl border border-white/20 group-hover:border-white/40 transition-all duration-300"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 rounded-lg transition-all duration-300" />
              </motion.div>

              <motion.div
                className="relative group"
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <img 
                  src="/4a.jpg" 
                  alt="Global Standards"
                  className="w-20 h-28 object-cover rounded-lg shadow-xl border border-white/20 group-hover:border-white/40 transition-all duration-300"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 rounded-lg transition-all duration-300" />
              </motion.div>
            </div>

            {/* Row 2: Small - Large - Small */}
            <div className="flex gap-3 items-end">
              <motion.div
                className="relative group"
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.9 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <img 
                  src="/3.jpg" 
                  alt="Partner Mindset"
                  className="w-18 h-16 object-cover rounded-lg shadow-xl border border-white/20 group-hover:border-white/40 transition-all duration-300"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 rounded-lg transition-all duration-300" />
              </motion.div>

              <motion.div
                className="relative group"
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.0 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <img 
                  src="/construction.jpg" 
                  alt="Construction Projects"
                  className="w-28 h-22 object-cover rounded-lg shadow-xl border border-white/20 group-hover:border-white/40 transition-all duration-300"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 rounded-lg transition-all duration-300" />
              </motion.div>

              <motion.div
                className="relative group"
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <img 
                  src="/hospitality.jpg" 
                  alt="Hospitality Services"
                  className="w-16 h-14 object-cover rounded-lg shadow-xl border border-white/20 group-hover:border-white/40 transition-all duration-300"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 rounded-lg transition-all duration-300" />
              </motion.div>
            </div>

            {/* Row 3: Large - Small - Large */}
            <div className="flex gap-3 items-end">
              <motion.div
                className="relative group"
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <img 
                  src="/tech.jpg" 
                  alt="Technology Solutions"
                  className="w-26 h-26 object-cover rounded-lg shadow-xl border border-white/20 group-hover:border-white/40 transition-all duration-300"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 rounded-lg transition-all duration-300" />
              </motion.div>

              <motion.div
                className="relative group"
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.3 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <img 
                  src="/events.jpg" 
                  alt="Events Management"
                  className="w-16 h-20 object-cover rounded-lg shadow-xl border border-white/20 group-hover:border-white/40 transition-all duration-300"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 rounded-lg transition-all duration-300" />
              </motion.div>

              <motion.div
                className="relative group"
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.4 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <img 
                  src="/1a.jpg" 
                  alt="Our Success"
                  className="w-22 h-30 object-cover rounded-lg shadow-xl border border-white/20 group-hover:border-white/40 transition-all duration-300"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 rounded-lg transition-all duration-300" />
              </motion.div>
            </div>
          </motion.div>
        ) : (
          // Mobile Layout - Grid layout instead of horizontal scroll
          <motion.div 
            className="mt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-lg font-semibold text-white mb-4 text-center">
              Our Work in Action
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { src: "/1a.jpg", alt: "Our Events" },
                { src: "/why-choose-2.jpg", alt: "Our Innovation" },
                { src: "/4a.jpg", alt: "Global Standards" },
                { src: "/construction.jpg", alt: "Construction Projects" },
                { src: "/tech.jpg", alt: "Technology Solutions" },
                { src: "/events.jpg", alt: "Events Management" }
              ].map((image, index) => (
                <motion.div
                  key={index}
                  className="relative group"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.1 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <img 
                    src={image.src} 
                    alt={image.alt}
                    className="w-full h-32 object-cover rounded-lg shadow-xl border border-white/20 group-hover:border-white/40 transition-all duration-300"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 rounded-lg transition-all duration-300" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Subtle sparkles - Reduced on mobile */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(isMobile ? 2 : 3)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1 + i * 0.2 }}
            className="absolute w-0.5 h-0.5 bg-white/40 rounded-full animate-pulse"
            style={{
              top: `${30 + i * 20}%`,
              left: `${15 + i * 25}%`,
              animationDelay: `${i * 1}s`,
            }}
          />
        ))}
      </div>
    </section>
  );
}