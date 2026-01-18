"use client";

import React, { useEffect, useRef, useState, ChangeEvent, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import ScrollDown from "@/components/ScrollDown";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUs from "@/components/WhyChooseUsSlim";
import GlobalPresence from "@/components/GlobalPresence ";
import ContactUs from "@/components/ContactUs";

/* ------------------------- Types ------------------------- */
interface Service {
  slug: string;
  title: string;
  blurb: string;
  icon: string;
  color: string;
}
interface FormData {
  name: string;
  email: string;
  message: string;
  service: string;
}

interface FeedbackData {
  rating: number;
  experience: string;
  email: string;
}

/* -------------------- Admin Data Types ------------------- */
interface SiteData {
  hero: {
    subtitle: string;
    title: string;
    description: string;
  };
  about: {
    title: string;
    subtitle: string;
    content: string;
    stats: { number: string; text: string }[];
  };
  services: Service[];
  whyChooseUs: {
    title: string;
    subtitle: string;
    commitment: {
      title: string;
      content: string[];
    };
    features: string[];
  };
   globalPresence: {
    title: string;
    subtitle: string;
    countries: { name: string; flag: string; description: string }[];
    companies: string[];
  };
  contact: {
    title: string;
    subtitle: string;
    contactInfo: {
      email: string;
      phone: string;
      address: string;
      social: {
        facebook: string;
        twitter: string;
        linkedin: string;
        instagram: string;
      };
    };
  };
}

/* -------------------- Fallback content ------------------- */
const FALLBACK_SERVICES: Service[] = [
  { slug: "events",        title: "Events",        blurb: "Large-scale concerts, festivals & turnkey event production.", icon: "🎤", color: "#1e40af" },
  { slug: "tech",          title: "Tech (IT)",     blurb: "Websites, apps, embedded & innovation—incl. drones for agro.", icon: "💻", color: "#1e40af" },
  { slug: "hospitality",   title: "Hospitality",   blurb: "Agro-tourism & adventure experiences across Nepal.",          icon: "🏔️", color: "#1e40af" },
  { slug: "trading",       title: "Trading",       blurb: "Import-export of agro, machinery, textiles, coffee/tea & more.", icon: "🚢", color: "#1e40af" },
  { slug: "media",         title: "Media",         blurb: "Editorial & digital media initiatives (e.g., Navyaata heritage).", icon: "📰", color: "#1e40af" },
  { slug: "marketing",     title: "Marketing",     blurb: "ATL/BTL advertising and brand activation for national clients.", icon: "📣", color: "#1e40af" },
  { slug: "agro",          title: "Agro",          blurb: "Organic ecosystem from farmers to consumers; fertilizer & biogas.", icon: "🌱", color: "#1e40af" },
  { slug: "construction",  title: "Construction",  blurb: "Future: real estate, rail, hydro—strategic infrastructure ventures.", icon: "🏗️", color: "#1e40af" },
];

const SLUG_ICON: Record<string, string> = {
  events: "🎤",
  tech: "💻",
  hospitality: "🏔️",
  trading: "🚢",
  media: "📰",
  marketing: "📣",
  agro: "🌱",
  construction: "🏗️",
};

/* -------------------- utilities -------------------- */
const dedupeBySlug = <T extends { slug: string }>(arr: T[]) =>
  arr.filter((x, i) => arr.findIndex(y => y.slug === x.slug) === i);

/* ------------------------ Page -------------------------- */
export default function Home() {
  const [logoState, setLogoState] = useState<'hidden' | 'floating' | 'navbar'>('hidden');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState<FormData>({ name: "", email: "", message: "", service: "" });
  const [baseServices] = useState<Service[]>(FALLBACK_SERVICES);
  const [extraServices, setExtraServices] = useState<Service[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [feedbackData, setFeedbackData] = useState<FeedbackData>({
    rating: 0,
    experience: "",
    email: ""
  });
  const [hoverRating, setHoverRating] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  /* -------------------- Admin Data State ------------------- */
  const [siteData, setSiteData] = useState<SiteData | null>(null);

  const heroRef = useRef<HTMLElement>(null);

  // Load admin data from localStorage
  useEffect(() => {
    const savedData = localStorage.getItem('site-data');
    if (savedData) {
      setSiteData(JSON.parse(savedData));
    }
  }, []);

  // Listen for storage changes (when admin saves data)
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

  // Toggle menu function
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Open feedback dialog
  const openFeedback = () => {
    setIsFeedbackOpen(true);
    setIsMenuOpen(false);
  };

  // Close feedback dialog
  const closeFeedback = () => {
    setIsFeedbackOpen(false);
    setFeedbackData({ rating: 0, experience: "", email: "" });
    setHoverRating(0);
  };

  // Handle feedback submission
  const handleFeedbackSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Feedback submitted:", feedbackData);
    alert("Thank you for your feedback!");
    closeFeedback();
  };

  // Close menu when clicking on a link
  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  // Combined scroll effect for logo animation, blur, and parallax
  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      const scrollTop = typeof window !== 'undefined' ? window.pageYOffset : 0;
      
      // Calculate scroll progress through hero section (0 to 1)
      if (heroRef.current) {
        const heroHeight = heroRef.current.offsetHeight;
        const progress = Math.min(scrollTop / heroHeight, 1);
        setScrollProgress(progress);
      }

      // Fixed logo animation logic - adjusted for mobile
      const aboutSection = document.getElementById('about');
      const heroSection = heroRef.current;
      
      if (aboutSection && heroSection) {
        const aboutRect = aboutSection.getBoundingClientRect();
        const aboutTop = aboutRect.top + scrollTop;
        const heroBottom = heroSection.offsetHeight;
        
        // Reset to hidden when back in hero section
        if (scrollTop < heroBottom * 0.3) {
          setLogoState('hidden');
        }
        // Start floating animation when leaving hero section
        else if (scrollTop > heroBottom * 0.3 && scrollTop < aboutTop - window.innerHeight / 2) {
          setLogoState('floating');
        }
        // Move to navbar when reaching about section
        else if (scrollTop > aboutTop - 100) {
          setLogoState('navbar');
        }
        // Go back to floating when scrolling up from about section
        else if (scrollTop < aboutTop - 100 && logoState === 'navbar') {
          setLogoState('floating');
        }
      }
      
      // Disable parallax on mobile for performance
      if (!isMobile) {
        const parallax = document.getElementById("hero-bg");
        if (parallax) parallax.style.transform = `translateY(${scrollTop * 0.5}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    (async () => {
      try {
        const res = await fetch("/api/site", { cache: "no-store" });
        if (!res.ok) return;
        const site = await res.json();
        const companies: any[] = site?.companies ?? [];

        // A) one card per company
        const fromCompanies: Service[] = companies.map((c) => ({
          slug: c.slug,
          title: c.name,
          blurb: c.tagline || c.introText || "Explore what we do",
          icon: SLUG_ICON[c.slug] || "✨",
          color: "#1e40af",
        }));

        // B) one card per admin-added service (under the company)
        const fromCompanyServices: Service[] = companies.flatMap((c) =>
          (c.services ?? []).map((s: any) => ({
            slug: s.slug ? `${c.slug}-${s.slug}` : `${c.slug}-svc-${Math.random().toString(36).slice(2, 8)}`,
            title: s.title || s.slug || "New Service",
            blurb: s.blurb || c.tagline || "Explore what we do",
            icon: s.icon || SLUG_ICON[s.slug ?? ""] || "✨",
            color: s.color || "#1e40af",
          }))
        );

        setExtraServices(dedupeBySlug([...fromCompanies, ...fromCompanyServices]));
      } catch {
        // ignore; keep fallbacks
      }
    })();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [logoState, isMobile]);

  // final: old services + dynamic
  const displayServices = dedupeBySlug([...baseServices, ...extraServices]);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({ name: "", email: "", message: "", service: "" });
  };

  // Navigation items
 const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Why Choose Us", href: "#why-choose-us" },
  { name: "Global Presence", href: "#global-presence" },
  { name: "Contact", href: "#contact" },
  { name: "Admin Access", href: "/admin/login" }, // ADD THIS LINE
];

  // Star rating component - mobile optimized
  const StarRating = ({ rating, onRatingChange, hoverRating, onHoverChange }: {
    rating: number;
    onRatingChange: (rating: number) => void;
    hoverRating: number;
    onHoverChange: (rating: number) => void;
  }) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className={`${isMobile ? 'text-xl' : 'text-2xl'} focus:outline-none transition-transform duration-200 hover:scale-110`}
            onClick={() => onRatingChange(star)}
            onMouseEnter={() => !isMobile && onHoverChange(star)}
            onMouseLeave={() => !isMobile && onHoverChange(0)}
            onTouchStart={() => isMobile && onHoverChange(star)}
            onTouchEnd={() => isMobile && onHoverChange(0)}
          >
            {star <= (hoverRating || rating) ? "★" : "☆"}
          </button>
        ))}
      </div>
    );
  };

  // Use admin data if available, otherwise use fallbacks
  const heroData = siteData?.hero || {
    subtitle: "Paradox City Inc. — A Group of Companies",
    title: "Services that scale from idea to impact",
    description: "Events, Tech, Hospitality, Trading, Media, Marketing & Agro — backed by real delivery in Nepal and beyond."
  };

  const aboutData = siteData?.about || {
    title: "About Paradox City",
    subtitle: "Where innovation meets tradition, creating powerful synergies that drive progress",
    content: `Founded in 2017, Paradox City Inc. emerged as a visionary conglomerate bridging traditional industries with cutting-edge innovation. Our name reflects our unique approach—transforming apparent contradictions into synergistic opportunities.

From our roots in Kathmandu, we've expanded across Nepal and beyond, delivering comprehensive solutions that blend local expertise with global standards.`,
    stats: [
      { number: "50+", text: "Projects" },
      { number: "11+", text: "Countries" },
      { number: "2017", text: "Founded" },
      { number: "13+", text: "Business Units" }
    ]
  };

  return (
    <main className="overflow-hidden">
      {/* Blur overlay that only shows during logo animation - reduced on mobile */}
      <motion.div 
        className="fixed inset-0 pointer-events-none z-40"
        style={{
          backdropFilter: `blur(${logoState === 'floating' ? scrollProgress * (isMobile ? 8 : 12) : 0}px)`,
          WebkitBackdropFilter: `blur(${logoState === 'floating' ? scrollProgress * (isMobile ? 8 : 12) : 0}px)`,
        }}
        animate={{
          opacity: logoState === 'floating' ? Math.min(scrollProgress * 1.5, 1) : 0,
        }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Hamburger Menu Button - Mobile Optimized */}
      <motion.button
        className="fixed top-4 right-4 z-50 flex flex-col items-center justify-center w-12 h-12 bg-black/80 backdrop-blur-sm rounded-lg border border-white/30 hover:bg-black transition-all duration-300 md:top-6 md:right-6 md:w-10 md:h-10"
        onClick={toggleMenu}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Menu"
      >
        <motion.span
          className="w-6 h-0.5 bg-white mb-1.5 rounded-full md:w-5"
          animate={{ 
            rotate: isMenuOpen ? 45 : 0,
            y: isMenuOpen ? 6 : 0
          }}
          transition={{ duration: 0.3 }}
        />
        <motion.span
          className="w-6 h-0.5 bg-white mb-1.5 rounded-full md:w-5"
          animate={{ opacity: isMenuOpen ? 0 : 1 }}
          transition={{ duration: 0.3 }}
        />
        <motion.span
          className="w-6 h-0.5 bg-white rounded-full md:w-5"
          animate={{ 
            rotate: isMenuOpen ? -45 : 0,
            y: isMenuOpen ? -6 : 0
          }}
          transition={{ duration: 0.3 }}
        />
      </motion.button>

      {/* Slide-out Navigation Menu - Mobile Optimized */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleMenu}
            />
            
            {/* Menu Panel - Full screen on mobile */}
            <motion.div
              className="fixed top-0 right-0 h-full w-full bg-black/95 backdrop-blur-md z-50 border-l border-white/20 shadow-2xl md:w-80"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              {/* Menu Header */}
              <div className="p-6 border-b border-white/20">
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                    <span className="text-black font-bold text-lg">P</span>
                  </div>
                  <span className="text-white font-bold text-xl">Paradox City</span>
                </motion.div>
              </div>

              {/* Navigation Links - Larger touch targets on mobile */}
              <nav className="p-6">
                <motion.ul className="space-y-4 md:space-y-3">
                  {navItems.map((item, index) => (
                    <motion.li key={item.name}>
                      <motion.a
                        href={item.href}
                        onClick={handleNavClick}
                        className="block px-4 py-4 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300 border border-transparent hover:border-white/30 text-lg md:text-base md:py-3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + index * 0.05 }}
                        whileHover={{ 
                          x: 5,
                          backgroundColor: "rgba(255,255,255,0.1)"
                        }}
                      >
                        {item.name}
                      </motion.a>
                    </motion.li>
                  ))}
                </motion.ul>
              </nav>

              {/* Feedback Section */}
              <motion.div 
                className="p-6 border-t border-white/20 mt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <h3 className="text-white font-semibold mb-3 text-lg md:text-base">Give Us Feedback</h3>
                <p className="text-white/70 text-sm mb-4 md:text-xs">
                  We'd love to hear your thoughts about our services.
                </p>
                <motion.button
                  onClick={openFeedback}
                  className="inline-flex items-center gap-2 bg-white text-black px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 hover:bg-gray-200 w-full justify-center md:py-2 md:text-sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Share Feedback</span>
                  <span>→</span>
                </motion.button>
              </motion.div>

              {/* Contact Info */}
              <motion.div 
                className="p-6 border-t border-white/20"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <h3 className="text-white font-semibold mb-3 text-lg md:text-base">Contact Info</h3>
                <div className="space-y-2 text-sm text-white/70 md:text-xs">
                  <p>{siteData?.contact?.contactInfo?.email || "info@paradoxcity.com"}</p>
                  <p>{siteData?.contact?.contactInfo?.phone || "+977-9801089475"}</p>
                  <p>{siteData?.contact?.contactInfo?.address || "Kathmandu, Nepal"}</p>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Feedback Dialog - Mobile Optimized */}
      <AnimatePresence>
        {isFeedbackOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeFeedback}
            />
            
            {/* Feedback Dialog - Full screen on mobile */}
            <motion.div
              className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-11/12 max-w-md bg-black/95 backdrop-blur-md z-50 rounded-2xl border border-white/20 shadow-2xl p-6 mx-4 md:mx-0"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              style={{
                maxHeight: isMobile ? '90vh' : 'auto',
                overflowY: isMobile ? 'auto' : 'visible'
              }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white md:text-lg">Share Your Experience</h2>
                <button
                  onClick={closeFeedback}
                  className="text-white/70 hover:text-white transition-colors duration-200 text-2xl md:text-xl"
                  aria-label="Close"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleFeedbackSubmit} className="space-y-6">
                {/* Rating */}
                <div>
                  <label className="block text-white text-sm font-medium mb-3 md:text-xs">
                    How would you rate your experience?
                  </label>
                  <div className="flex items-center gap-4 flex-wrap">
                    <StarRating
                      rating={feedbackData.rating}
                      onRatingChange={(rating) => setFeedbackData({ ...feedbackData, rating })}
                      hoverRating={hoverRating}
                      onHoverChange={setHoverRating}
                    />
                    <span className="text-white text-sm md:text-xs">
                      {feedbackData.rating > 0 ? `${feedbackData.rating}/5` : "Select rating"}
                    </span>
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="feedback-email" className="block text-white text-sm font-medium mb-2 md:text-xs">
                    Email (optional)
                  </label>
                  <input
                    type="email"
                    id="feedback-email"
                    value={feedbackData.email}
                    onChange={(e) => setFeedbackData({ ...feedbackData, email: e.target.value })}
                    className="w-full px-3 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/50 focus:bg-white/15 transition-all duration-300 text-sm md:py-2 md:text-xs"
                    placeholder="your@email.com"
                  />
                </div>

                {/* Experience */}
                <div>
                  <label htmlFor="feedback-experience" className="block text-white text-sm font-medium mb-2 md:text-xs">
                    Share your experience
                  </label>
                  <textarea
                    id="feedback-experience"
                    value={feedbackData.experience}
                    onChange={(e) => setFeedbackData({ ...feedbackData, experience: e.target.value })}
                    rows={isMobile ? 3 : 4}
                    className="w-full px-3 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/50 focus:bg-white/15 transition-all duration-300 resize-none text-sm md:py-2 md:text-xs"
                    placeholder="Tell us about your experience with our services..."
                    required
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={!feedbackData.experience || feedbackData.rating === 0}
                  className="w-full bg-white text-black py-4 px-4 rounded-lg font-medium text-sm transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 md:py-3 md:text-xs"
                  whileHover={{ scale: feedbackData.experience && feedbackData.rating > 0 ? 1.02 : 1 }}
                  whileTap={{ scale: feedbackData.experience && feedbackData.rating > 0 ? 0.98 : 1 }}
                >
                  Submit Feedback
                </motion.button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Logo Animation - Mobile Optimized */}
      <AnimatePresence>
        {(logoState === 'floating' || logoState === 'navbar') && (
          <motion.div
            key="moving-logo"
            initial={false}
            animate={{
              scale: logoState === 'floating' ? (isMobile ? 0.8 : 1) : (isMobile ? 1.2 : 1.8),
              top: logoState === 'floating' ? '50%' : (isMobile ? '1rem' : '2rem'),
              left: logoState === 'floating' ? '50%' : (isMobile ? '1rem' : '2rem'),
              x: logoState === 'floating' ? '-50%' : '0%',
              y: logoState === 'floating' ? '-50%' : '0%',
            }}
            transition={{
              duration: 0.8,
              type: "spring",
              stiffness: 100,
              damping: 15
            }}
            className="fixed z-50 pointer-events-none"
            style={{
              originX: 0.5,
              originY: 0.5,
              filter: 'none',
            }}
          >
            <img 
              src="/logo.png" 
              alt="Paradox City" 
              className={logoState === 'floating' ? 
                (isMobile ? "h-16 w-auto" : "h-20 w-auto") : 
                (isMobile ? "h-8 w-auto" : "h-10 w-auto")}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement!.innerHTML = `
                  <div class="${logoState === 'floating' ? 
                    (isMobile ? 'text-white font-bold text-2xl bg-black/50 p-3 rounded-lg backdrop-blur-sm' : 'text-white font-bold text-4xl bg-black/50 p-4 rounded-lg backdrop-blur-sm') : 
                    (isMobile ? 'text-white font-bold text-lg bg-black/30 p-1 rounded' : 'text-white font-bold text-xl bg-black/30 p-2 rounded')}">
                    Paradox City
                  </div>
                `;
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
{/* // HERO SECTION - Mobile Optimized (FIXED - keeping your animations) */}
<section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden bg-black">
  {/* Background with maintained image - fixed on mobile */}
  <div className="absolute inset-0">
    <div 
      className="w-full h-full bg-cover bg-center bg-no-repeat"
      style={{ 
        backgroundImage: "url('/about-bg.jpg')",
        backgroundAttachment: isMobile ? 'scroll' : 'fixed'
      }}
    />
    <div className="absolute inset-0 bg-black/70" />
  </div>

  {/* Simple gradient overlay */}
  <div className="absolute inset-0 bg-gradient-to-br from-gray-900/80 via-blue-900/60 to-purple-900/70 -z-10">
    {/* Static stars pattern - reduced on mobile */}
    <div className="absolute inset-0 opacity-30">
      {!isMobile && (
        <>
          <div className="absolute top-10 left-10 w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '0s' }} />
          <div className="absolute top-20 left-20 w-2 h-2 bg-white rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-40 left-80 w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
          <div className="absolute top-60 left-60 w-1.5 h-1.5 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
          <div className="absolute top-80 left-40 w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '1.5s' }} />
        </>
      )}
    </div>
  </div>

  <div className="container-xxl pt-20 px-4 md:pt-24 md:ml-12 lg:ml-20 relative z-10">
    {/* Drop line design element - hidden on mobile */}
    {!isMobile && (
      <div className="absolute left-0 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-white/50 to-transparent"></div>
    )}
    
    {/* Subtitle with typewriter effect */}
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="overflow-hidden"
    >
      <motion.p
        initial={{ width: 0 }}
        animate={{ width: "100%" }}
        transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
        className="text-white text-base md:text-lg lg:text-xl font-light mb-3 max-w-lg whitespace-nowrap overflow-hidden"
      >
        {heroData.subtitle}
      </motion.p>
    </motion.div>

    {/* Main heading with staggered word animation - Mobile optimized */}
    <motion.h1
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5, delay: 0.5 }}
      className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-4 max-w-2xl leading-tight"
    >
      <motion.span
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="inline-block"
      >
        Services that scale from{" "}
      </motion.span>
      <motion.span
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 1.2, type: "spring", stiffness: 100 }}
        className="text-blue-400 inline-block"
      >
        idea
      </motion.span>
      <motion.span
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.4 }}
        className="inline-block"
      >
        {" "}to{" "}
      </motion.span>
      <motion.span
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 1.6, type: "spring", stiffness: 100 }}
        className="text-blue-400 inline-block"
      >
        impact
      </motion.span>
    </motion.h1>

    {/* Description with fade up animation */}
    <motion.p
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 2, ease: "easeOut" }}
      className="text-white/90 text-sm md:text-base lg:text-lg leading-relaxed max-w-xl mb-8"
    >
      {heroData.description}
    </motion.p>

    {/* Buttons with staggered slide in - Stack on mobile */}
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, adelay: 2.5 }}
      className="flex gap-4 flex-col sm:flex-row"
    >
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 2.7, type: "spring", stiffness: 80 }}
      >
        <a href="#services" className="btn text-sm md:text-base px-6 py-3 transform hover:scale-105 transition-all duration-300 bg-white text-black hover:bg-gray-200 rounded-lg font-medium w-full sm:w-auto text-center block">
          Explore Services
        </a>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 2.9, type: "spring", stiffness: 80 }}
      >
        <a href="#contact" className="btn text-sm md:text-base px-6 py-3 border border-white text-white hover:bg-white hover:text-black transform hover:scale-105 transition-all duration-300 rounded-lg font-medium w-full sm:w-auto text-center block">
          Contact Us
        </a>
      </motion.div>
    </motion.div>

    <ScrollDown />
  </div>
</section>

      {/* ABOUT US SECTION - Mobile Optimized */}
      <section id="about" className="py-16 md:py-24 relative overflow-hidden min-h-screen">
        {/* Background Image */}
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
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6 md:space-y-8"
            >
              {/* Elegant Header */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-white mb-3 drop-shadow">
                  {aboutData.title}
                </h2>
                <motion.p 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-white/80 text-xs md:text-sm leading-relaxed max-w-xl"
                >
                  {aboutData.subtitle}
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
                  Our Story
                </motion.h3>
                
                <div className="space-y-3">
                  {aboutData.content.split('\n').map((paragraph, index) => (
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

                {/* Simple Stats - Grid adjusted for mobile */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                  className="grid grid-cols-2 gap-3 mt-6"
                >
                  {aboutData.stats.map((stat, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                      className="text-center p-3 bg-white/5 rounded-lg border border-white/10"
                    >
                      <div className="text-white font-semibold text-base md:text-sm">{stat.number}</div>
                      <div className="text-white/70 text-xs mt-1 md:text-xs">{stat.text}</div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>

              {/* Simple Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="pt-4"
              >
                <a 
                  href="#services" 
                  className="inline-flex items-center gap-2 bg-white text-gray-900 px-5 py-3 rounded-lg font-medium text-sm hover:bg-gray-100 transition-all duration-300 hover:scale-105 w-full justify-center sm:w-auto md:py-2.5"
                >
                  <span>Explore Services</span>
                  <span>→</span>
                </a>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Bottom Image - Better positioning for mobile */}
          <motion.img 
            src="/dbg.png" 
            alt="Our Work" 
            initial={{ opacity: 0, scale: 0.8, x: 50 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
            className={`absolute z-20 object-cover rounded-lg shadow-xl ${
              isMobile 
                ? "bottom-4 right-4 w-32 h-24"  // Smaller and positioned for mobile
                : "bottom-8 right-8 w-56 h-40"  // Original size for desktop
            }`}
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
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

      {/* SERVICES - USING NEW COMPONENT */}
      <ServicesSection />
      <WhyChooseUs />
      <GlobalPresence />
      <ContactUs />
    </main>
  );
}