// app/admin/page.tsx
"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";

/* ------------------------- Types ------------------------- */
interface Service {
  slug: string;
  title: string;
  blurb: string;
  icon: string;
  color: string;
  video?: string;
}

interface Country {
  name: string;
  flag: string;
  description: string;
}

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
  hero: {
    subtitle: string;
    title: string;
    description: string;
    titlePart1?: string;
    titlePart2?: string;
    titlePart3?: string;
    titlePart4?: string;
  };
  about: {
    title: string;
    subtitle: string;
    content: string;
    stats: { number: string; text: string }[];
  };
  services: Service[];
  whyChooseUs: WhyChooseUsData;
  globalPresence: {
    title: string;
    subtitle: string;
    countries: Country[];
    companies: string[]; // ADD THIS LINE
  };
  contact: {
    title: string;
    subtitle: string;
    contactInfo: ContactInfo;
  };
}

export default function AdminPage() {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [currentEditingSection, setCurrentEditingSection] = useState<string | null>(null);
  const [siteData, setSiteData] = useState<SiteData>({
  hero: {
    subtitle: "Paradox City Inc. — A Group of Companies",
    title: "Services that scale from idea to impact",
    description: "Events, Tech, Hospitality, Trading, Media, Marketing & Agro — backed by real delivery in Nepal and beyond."
  },
  about: {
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
  },
  services: [
    { slug: "events", title: "Events", blurb: "Large-scale concerts, festivals & turnkey event production.", icon: "🎤", color: "#1e40af" },
    { slug: "tech", title: "Tech (IT)", blurb: "Websites, apps, embedded & innovation—incl. drones for agro.", icon: "💻", color: "#1e40af" },
    { slug: "hospitality", title: "Hospitality", blurb: "Agro-tourism & adventure experiences across Nepal.", icon: "🏔️", color: "#1e40af" },
    { slug: "trading", title: "Trading", blurb: "Import-export of agro, machinery, textiles, coffee/tea & more.", icon: "🚢", color: "#1e40af" },
    { slug: "media", title: "Media", blurb: "Editorial & digital media initiatives (e.g., Navyaata heritage).", icon: "📰", color: "#1e40af" },
    { slug: "marketing", title: "Marketing", blurb: "ATL/BTL advertising and brand activation for national clients.", icon: "📣", color: "#1e40af" },
    { slug: "agro", title: "Agro", blurb: "Organic ecosystem from farmers to consumers; fertilizer & biogas.", icon: "🌱", color: "#1e40af" },
    { slug: "construction", title: "Construction", blurb: "Future: real estate, rail, hydro—strategic infrastructure ventures.", icon: "🏗️", color: "#1e40af" },
  ],
  whyChooseUs: {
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
  },
  globalPresence: {
    title: "Global Presence",
    subtitle: "Expanding our footprint across continents with local expertise",
    countries: [
      { name: "Nepal", flag: "🇳🇵", description: "Headquarters and primary operations" },
      { name: "India", flag: "🇮🇳", description: "Technology and trading partnerships" },
      { name: "USA", flag: "🇺🇸", description: "Strategic partnerships and innovation hub" },
      { name: "UAE", flag: "🇦🇪", description: "Middle East operations and trading" },
      { name: "Japan", flag: "🇯🇵", description: "Technology and cultural exchanges" },
      { name: "Australia", flag: "🇦🇺", description: "Agro-business and education partnerships" }
    ],
    companies: [ // ADD THIS ARRAY
      "Paradox Events", "Paradox Construction", "Paradox Hospitality", 
      "Paradox Trading", "Paradox Media", "Paradox Marketing", 
      "Paradox Agro", "Paradox Technology", "Paradox Innovations",
      "Paradox Logistics", "Paradox Real Estate", "Paradox Energy",
      "Paradox Foundation"
    ]
  },
  contact: {
    title: "Contact Us",
    subtitle: "Ready to start your project? Get in touch with us.",
    contactInfo: {
      email: "info@paradoxcity.com",
      phone: "+977-1-4000000",
      address: "Kathmandu, Nepal",
      social: {
        facebook: "https://facebook.com/paradoxcity",
        twitter: "https://twitter.com/paradoxcity",
        linkedin: "https://linkedin.com/company/paradoxcity",
        instagram: "https://instagram.com/paradoxcity"
      }
    }
  }
});

  // Check authentication on mount
  useEffect(() => {
    const isAuthenticated = localStorage.getItem('admin-authenticated');
    if (!isAuthenticated) {
      router.push('/admin/login');
    }
  }, [router]);

  // Load saved data
  useEffect(() => {
    const savedData = localStorage.getItem('site-data');
    if (savedData) {
      setSiteData(JSON.parse(savedData));
    }
  }, []);

  // Save data when it changes
  useEffect(() => {
    localStorage.setItem('site-data', JSON.stringify(siteData));
  }, [siteData]);

  const handleSave = () => {
    localStorage.setItem('site-data', JSON.stringify(siteData));
    alert('Changes saved successfully!');
    setIsEditing(false);
    setCurrentEditingSection(null);
  };

  const handleCancel = () => {
    const savedData = localStorage.getItem('site-data');
    if (savedData) {
      setSiteData(JSON.parse(savedData));
    }
    setIsEditing(false);
    setCurrentEditingSection(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('admin-authenticated');
    router.push('/admin/login');
  };

  // Edit functions
  const startEditing = (section: string) => {
    setIsEditing(true);
    setCurrentEditingSection(section);
  };

  // Hero functions
  const updateHero = (field: string, value: string) => {
    setSiteData(prev => ({
      ...prev,
      hero: { ...prev.hero, [field]: value }
    }));
  };

  // About functions
  const updateAbout = (field: string, value: string) => {
    setSiteData(prev => ({
      ...prev,
      about: { ...prev.about, [field]: value }
    }));
  };

  const updateStat = (index: number, field: string, value: string) => {
    setSiteData(prev => ({
      ...prev,
      about: {
        ...prev.about,
        stats: prev.about.stats.map((stat, i) => 
          i === index ? { ...stat, [field]: value } : stat
        )
      }
    }));
  };

  // Services functions
  const updateService = (index: number, field: string, value: string) => {
    setSiteData(prev => ({
      ...prev,
      services: prev.services.map((service, i) => 
        i === index ? { ...service, [field]: value } : service
      )
    }));
  };

  const addService = () => {
    setSiteData(prev => ({
      ...prev,
      services: [
        ...prev.services,
        { slug: '', title: '', blurb: '', icon: '', color: '#1e40af' }
      ]
    }));
  };

  const removeService = (index: number) => {
    setSiteData(prev => ({
      ...prev,
      services: prev.services.filter((_, i) => i !== index)
    }));
  };

  // Why Choose Us functions
  const updateWhyChooseUs = (field: string, value: string) => {
    setSiteData(prev => ({
      ...prev,
      whyChooseUs: { ...prev.whyChooseUs, [field]: value }
    }));
  };

  const updateCommitmentContent = (index: number, value: string) => {
    setSiteData(prev => ({
      ...prev,
      whyChooseUs: {
        ...prev.whyChooseUs,
        commitment: {
          ...prev.whyChooseUs.commitment,
          content: prev.whyChooseUs.commitment.content.map((content, i) => 
            i === index ? value : content
          )
        }
      }
    }));
  };

  const updateFeature = (index: number, value: string) => {
    setSiteData(prev => ({
      ...prev,
      whyChooseUs: {
        ...prev.whyChooseUs,
        features: prev.whyChooseUs.features.map((feature, i) => 
          i === index ? value : feature
        )
      }
    }));
  };

  const addFeature = () => {
    setSiteData(prev => ({
      ...prev,
      whyChooseUs: {
        ...prev.whyChooseUs,
        features: [...prev.whyChooseUs.features, '']
      }
    }));
  };

  const removeFeature = (index: number) => {
    setSiteData(prev => ({
      ...prev,
      whyChooseUs: {
        ...prev.whyChooseUs,
        features: prev.whyChooseUs.features.filter((_, i) => i !== index)
      }
    }));
  };

  // Global Presence functions
  const updateGlobalPresence = (field: string, value: string) => {
    setSiteData(prev => ({
      ...prev,
      globalPresence: { ...prev.globalPresence, [field]: value }
    }));
  };

  const updateCountry = (index: number, field: string, value: string) => {
    setSiteData(prev => ({
      ...prev,
      globalPresence: {
        ...prev.globalPresence,
        countries: prev.globalPresence.countries.map((country, i) => 
          i === index ? { ...country, [field]: value } : country
        )
      }
    }));
  };

  const addCountry = () => {
    setSiteData(prev => ({
      ...prev,
      globalPresence: {
        ...prev.globalPresence,
        countries: [
          ...prev.globalPresence.countries,
          { name: '', flag: '', description: '' }
        ]
      }
    }));
  };

  const removeCountry = (index: number) => {
    setSiteData(prev => ({
      ...prev,
      globalPresence: {
        ...prev.globalPresence,
        countries: prev.globalPresence.countries.filter((_, i) => i !== index)
      }
    }));
  };
  // Company functions
const updateCompany = (index: number, value: string) => {
  setSiteData(prev => ({
    ...prev,
    globalPresence: {
      ...prev.globalPresence,
      companies: prev.globalPresence.companies.map((company, i) => 
        i === index ? value : company
      )
    }
  }));
};

const addCompany = () => {
  setSiteData(prev => ({
    ...prev,
    globalPresence: {
      ...prev.globalPresence,
      companies: [...prev.globalPresence.companies, 'New Company']
    }
  }));
};

const removeCompany = (index: number) => {
  setSiteData(prev => ({
    ...prev,
    globalPresence: {
      ...prev.globalPresence,
      companies: prev.globalPresence.companies.filter((_, i) => i !== index)
    }
  }));
};

  // Contact functions
  const updateContact = (field: string, value: string) => {
    setSiteData(prev => ({
      ...prev,
      contact: { ...prev.contact, [field]: value }
    }));
  };

  const updateContactInfo = (field: string, value: string) => {
    setSiteData(prev => ({
      ...prev,
      contact: {
        ...prev.contact,
        contactInfo: { ...prev.contact.contactInfo, [field]: value }
      }
    }));
  };

  const updateSocial = (platform: string, value: string) => {
    setSiteData(prev => ({
      ...prev,
      contact: {
        ...prev.contact,
        contactInfo: {
          ...prev.contact.contactInfo,
          social: { ...prev.contact.contactInfo.social, [platform]: value }
        }
      }
    }));
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Admin Header */}
      <header className="bg-black/80 backdrop-blur-md border-b border-white/20 p-4 sticky top-0 z-50">
        <div className="container-xxl flex justify-between items-center">
          <h1 className="text-xl font-bold text-white">Admin Panel - Paradox City</h1>
          <div className="flex gap-4">
            {isEditing ? (
              <>
                <button
                  onClick={handleSave}
                  className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
                >
                  Save Changes
                </button>
                <button
                  onClick={handleCancel}
                  className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                Edit Mode
              </button>
            )}
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Editable Content */}
      <main className="overflow-hidden">
        {/* HERO SECTION */}
<section className="relative min-h-screen flex items-center overflow-hidden bg-black">
  <div className="absolute inset-0">
    <div 
      className="w-full h-full bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/about-bg.jpg')" }}
    />
    <div className="absolute inset-0 bg-black/70" />
  </div>

  <div className="container-xxl pt-20 px-4 md:pt-24 md:ml-12 lg:ml-20 relative z-10">
    {/* Edit Button */}
    {isEditing && (
      <button
        onClick={() => startEditing('hero')}
        className="absolute top-4 right-4 bg-yellow-500 text-black px-3 py-1 rounded text-sm"
      >
        Edit Hero
      </button>
    )}

    {currentEditingSection === 'hero' && isEditing ? (
      <div className="space-y-4 bg-white/10 p-6 rounded-lg">
        <input
          type="text"
          value={siteData.hero.subtitle}
          onChange={(e) => updateHero('subtitle', e.target.value)}
          className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white"
          placeholder="Subtitle"
        />
        
        {/* Complex title editing to match your main page structure */}
        <div className="space-y-3">
          <label className="text-white text-sm font-semibold">Hero Title Parts</label>
          <input
            type="text"
            value={siteData.hero.titlePart1 || "Services that scale from"}
            onChange={(e) => updateHero('titlePart1', e.target.value)}
            className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white"
            placeholder="First part of title"
          />
          <input
            type="text"
            value={siteData.hero.titlePart2 || "idea"}
            onChange={(e) => updateHero('titlePart2', e.target.value)}
            className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-blue-400"
            placeholder="Highlighted word 1"
          />
          <input
            type="text"
            value={siteData.hero.titlePart3 || "to"}
            onChange={(e) => updateHero('titlePart3', e.target.value)}
            className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white"
            placeholder="Middle part"
          />
          <input
            type="text"
            value={siteData.hero.titlePart4 || "impact"}
            onChange={(e) => updateHero('titlePart4', e.target.value)}
            className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-blue-400"
            placeholder="Highlighted word 2"
          />
        </div>

        <textarea
          value={siteData.hero.description}
          onChange={(e) => updateHero('description', e.target.value)}
          className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white"
          rows={3}
          placeholder="Description"
        />
        
        <p className="text-white/70 text-xs">
          Note: Your main page has complex animations. Changes here will only affect the subtitle and description.
          To change the main title, you'll need to update the hardcoded animations in your main page.tsx.
        </p>
      </div>
    ) : (
      <>
        {/* This matches your main page's complex animation structure */}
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
            {siteData.hero.subtitle}
          </motion.p>
        </motion.div>

        {/* Complex title structure matching your main page */}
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

        <motion.p 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-white/90 text-sm md:text-base lg:text-lg leading-relaxed max-w-xl mb-8"
        >
          {siteData.hero.description}
        </motion.p>
      </>
    )}

    {/* Buttons */}
    <div className="flex gap-4 flex-col sm:flex-row">
      <a href="#services" className="btn text-sm md:text-base px-6 py-3 bg-white text-black hover:bg-gray-200 rounded-lg font-medium w-full sm:w-auto text-center">
        Explore Services
      </a>
      <a href="#contact" className="btn text-sm md:text-base px-6 py-3 border border-white text-white hover:bg-white hover:text-black rounded-lg font-medium w-full sm:w-auto text-center">
        Contact Us
      </a>
    </div>
  </div>
</section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-16 md:py-24 relative overflow-hidden min-h-screen">
          <div className="absolute inset-0 z-0">
            <div 
              className="w-full h-full bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: "url('/about-bg.jpg')" }}
            />
            <div className="absolute inset-0 bg-black/70 backdrop-blur-[1px]" />
          </div>

          <div className="container-xxl relative z-10 px-4 md:px-0">
            {/* Edit Button */}
            {isEditing && (
              <button
                onClick={() => startEditing('about')}
                className="absolute top-4 right-4 bg-yellow-500 text-black px-3 py-1 rounded text-sm"
              >
                Edit About
              </button>
            )}

            <div className="max-w-3xl">
              {currentEditingSection === 'about' && isEditing ? (
                <div className="space-y-4 bg-white/10 p-6 rounded-lg">
                  <input
                    type="text"
                    value={siteData.about.title}
                    onChange={(e) => updateAbout('title', e.target.value)}
                    className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white text-xl font-semibold"
                    placeholder="About Title"
                  />
                  <input
                    type="text"
                    value={siteData.about.subtitle}
                    onChange={(e) => updateAbout('subtitle', e.target.value)}
                    className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white"
                    placeholder="About Subtitle"
                  />
                  <textarea
                    value={siteData.about.content}
                    onChange={(e) => updateAbout('content', e.target.value)}
                    className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white"
                    rows={6}
                    placeholder="About Content"
                  />
                  
                  <div className="pt-4 border-t border-white/20">
                    <h4 className="text-white font-semibold mb-3">Stats</h4>
                    <div className="grid grid-cols-2 gap-3">
                      {siteData.about.stats.map((stat, index) => (
                        <div key={index} className="space-y-2">
                          <input
                            type="text"
                            value={stat.number}
                            onChange={(e) => updateStat(index, 'number', e.target.value)}
                            className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white text-center"
                            placeholder="Number"
                          />
                          <input
                            type="text"
                            value={stat.text}
                            onChange={(e) => updateStat(index, 'text', e.target.value)}
                            className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white text-center text-sm"
                            placeholder="Text"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="space-y-6 md:space-y-8"
                  >
                    <div>
                      <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-white mb-3">
                        {siteData.about.title}
                      </h2>
                      <p className="text-white/80 text-xs md:text-sm leading-relaxed max-w-xl">
                        {siteData.about.subtitle}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-white">Our Story</h3>
                      <div className="text-white/90 text-sm leading-relaxed space-y-3">
                        {siteData.about.content.split('\n').map((paragraph, index) => (
                          <p key={index}>{paragraph}</p>
                        ))}
                      </div>
                    </div>

                    {/* Stats */}
                    <motion.div 
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      className="grid grid-cols-2 gap-3 mt-6"
                    >
                      {siteData.about.stats.map((stat, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          className="text-center p-3 bg-white/5 rounded-lg border border-white/10"
                        >
                          <div className="text-white font-semibold text-base">{stat.number}</div>
                          <div className="text-white/70 text-xs mt-1">{stat.text}</div>
                        </motion.div>
                      ))}
                    </motion.div>
                  </motion.div>
                </>
              )}

              {/* Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="pt-4"
              >
                <a 
                  href="#services" 
                  className="inline-flex items-center gap-2 bg-white text-gray-900 px-5 py-3 rounded-lg font-medium text-sm hover:bg-gray-100 transition-all duration-300 hover:scale-105 w-full justify-center sm:w-auto"
                >
                  <span>Explore Services</span>
                  <span>→</span>
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section id="services" className="py-16 md:py-24 bg-black">
          <div className="container-xxl">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-white">Our Services</h2>
              {isEditing && (
                <button
                  onClick={addService}
                  className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
                >
                  Add Service
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {siteData.services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300"
                >
                  {isEditing ? (
                    <div className="space-y-3">
                      <input
                        type="text"
                        value={service.icon}
                        onChange={(e) => updateService(index, 'icon', e.target.value)}
                        className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white text-2xl text-center"
                        placeholder="Icon (emoji)"
                      />
                      <input
                        type="text"
                        value={service.title}
                        onChange={(e) => updateService(index, 'title', e.target.value)}
                        className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white font-semibold"
                        placeholder="Service Title"
                      />
                      <textarea
                        value={service.blurb}
                        onChange={(e) => updateService(index, 'blurb', e.target.value)}
                        className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white text-sm"
                        rows={3}
                        placeholder="Service Description"
                      />
                      <input
                        type="text"
                        value={service.color}
                        onChange={(e) => updateService(index, 'color', e.target.value)}
                        className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white"
                        placeholder="Color"
                      />
                      <button
                        onClick={() => removeService(index)}
                        className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="text-3xl mb-4">{service.icon}</div>
                      <h3 className="text-xl font-semibold text-white mb-3">{service.title}</h3>
                      <p className="text-white/70 text-sm leading-relaxed mb-4">{service.blurb}</p>
                      <div className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm font-medium cursor-pointer">
                        Learn more <span>→</span>
                      </div>
                    </>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US SECTION */}
        <section id="why-choose-us" className="py-16 md:py-24 relative overflow-hidden min-h-screen">
          <div className="absolute inset-0 z-0">
            <div 
              className="w-full h-full bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: "url('/about-bg.jpg')" }}
            />
            <div className="absolute inset-0 bg-black/70 backdrop-blur-[1px]" />
          </div>

          <div className="container-xxl relative z-10">
            {/* Edit Button */}
            {isEditing && (
              <button
                onClick={() => startEditing('why-choose-us')}
                className="absolute top-4 right-4 bg-yellow-500 text-black px-3 py-1 rounded text-sm"
              >
                Edit Why Choose Us
              </button>
            )}

            <div className="max-w-2xl mr-auto">
              {currentEditingSection === 'why-choose-us' && isEditing ? (
                <div className="space-y-6 bg-white/10 p-6 rounded-lg">
                  <input
                    type="text"
                    value={siteData.whyChooseUs.title}
                    onChange={(e) => updateWhyChooseUs('title', e.target.value)}
                    className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white text-2xl font-semibold"
                    placeholder="Title"
                  />
                  <textarea
                    value={siteData.whyChooseUs.subtitle}
                    onChange={(e) => updateWhyChooseUs('subtitle', e.target.value)}
                    className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white"
                    rows={2}
                    placeholder="Subtitle"
                  />
                  
                  <div className="space-y-4">
                    <input
                      type="text"
                      value={siteData.whyChooseUs.commitment.title}
                      onChange={(e) => updateWhyChooseUs('commitment.title', e.target.value)}
                      className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white font-semibold"
                      placeholder="Commitment Title"
                    />
                    {siteData.whyChooseUs.commitment.content.map((content, index) => (
                      <textarea
                        key={index}
                        value={content}
                        onChange={(e) => updateCommitmentContent(index, e.target.value)}
                        className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white"
                        rows={3}
                        placeholder={`Commitment paragraph ${index + 1}`}
                      />
                    ))}
                  </div>

                  <div className="pt-4 border-t border-white/20">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="text-white font-semibold">Features</h4>
                      <button
                        onClick={addFeature}
                        className="bg-green-500 text-white px-3 py-1 rounded text-sm"
                      >
                        + Add Feature
                      </button>
                    </div>
                    {siteData.whyChooseUs.features.map((feature, index) => (
                      <div key={index} className="flex gap-2 mb-2">
                        <input
                          type="text"
                          value={feature}
                          onChange={(e) => updateFeature(index, e.target.value)}
                          className="flex-1 px-3 py-2 bg-white/20 border border-white/30 rounded text-white text-sm"
                          placeholder="Feature description"
                        />
                        <button
                          onClick={() => removeFeature(index)}
                          className="bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="space-y-8"
                >
                  <div>
                    <h2 className="text-2xl md:text-3xl font-semibold text-white mb-3">
                      {siteData.whyChooseUs.title}
                    </h2>
                    <p className="text-white/80 text-sm leading-relaxed max-w-xl">
                      {siteData.whyChooseUs.subtitle}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white">
                      {siteData.whyChooseUs.commitment.title}
                    </h3>
                    <div className="space-y-3">
                      {siteData.whyChooseUs.commitment.content.map((content, index) => (
                        <p key={index} className="text-white/90 text-sm leading-relaxed">
                          {content}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4 pt-4">
                    <h3 className="text-lg font-semibold text-white">What Sets Us Apart</h3>
                    <div className="space-y-3">
                      {siteData.whyChooseUs.features.map((feature, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 bg-blue-300 rounded-full mt-2 flex-shrink-0" />
                          <p className="text-white/80 text-sm leading-relaxed">{feature}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4">
                    <a 
                      href="#contact" 
                      className="inline-flex items-center gap-2 bg-white text-gray-900 px-5 py-2.5 rounded-lg font-medium text-sm hover:bg-gray-100 transition-all duration-300 hover:scale-105"
                    >
                      <span>Start Your Project</span>
                      <span>→</span>
                    </a>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </section>

        {/* GLOBAL PRESENCE SECTION - MATCHING MAIN PAGE */}
<section id="global-presence" className="py-20 relative overflow-hidden min-h-screen">
  {/* Background Image - Same as About */}
  <div className="absolute inset-0 z-0">
    <div 
      className="w-full h-full bg-cover bg-center bg-no-repeat bg-fixed"
      style={{ backgroundImage: "url('/about-bg.jpg')" }}
    />
    <div className="absolute inset-0 bg-black/70 backdrop-blur-[1px]" />
  </div>

  <div className="container mx-auto px-4 relative z-10">
    {/* Edit Button */}
    {isEditing && (
      <button
        onClick={() => startEditing('global')}
        className="absolute top-4 right-4 bg-yellow-500 text-black px-3 py-1 rounded text-sm z-20"
      >
        Edit Global Presence
      </button>
    )}

    <div className="text-center mb-12">
      {currentEditingSection === 'global' && isEditing ? (
        <div className="space-y-4 bg-white/10 p-6 rounded-lg max-w-2xl mx-auto">
          <input
            type="text"
            value={siteData.globalPresence.title}
            onChange={(e) => updateGlobalPresence('title', e.target.value)}
            className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white text-4xl font-bold text-center"
            placeholder="Global Presence Title"
          />
          <textarea
            value={siteData.globalPresence.subtitle}
            onChange={(e) => updateGlobalPresence('subtitle', e.target.value)}
            className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white text-center"
            rows={2}
            placeholder="Global Presence Subtitle"
          />
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {siteData.globalPresence.title}
          </motion.h2>
          <motion.p
            className="text-lg text-white/80 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {siteData.globalPresence.subtitle}
          </motion.p>
        </motion.div>
      )}
    </div>

    {/* Simplified Content for Admin Panel */}
    <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-16">
      {/* Globe Placeholder */}
      <motion.div 
        className="flex-1 flex justify-center"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
      >
        <div className="relative w-full max-w-[600px] h-[400px] bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 flex items-center justify-center">
          <div className="text-center text-white/70">
            <div className="text-6xl mb-4">🌍</div>
            <p className="text-lg">Interactive 3D Globe</p>
            <p className="text-sm mt-2">(Shows on main website)</p>
          </div>
        </div>
      </motion.div>

      {/* Company Information */}
      <motion.div 
        className="flex-1 max-w-lg lg:ml-4"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <motion.h3 
          className="text-2xl font-bold text-white mb-4"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          Our Global Network
        </motion.h3>
        <div className="space-y-3">
          <motion.div 
            className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            <motion.h4 
              className="text-lg font-semibold text-white mb-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 1.0 }}
            >
              Strategic Locations
            </motion.h4>
            <motion.p 
              className="text-white/80 text-xs leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 1.1 }}
            >
              With operations in {siteData.globalPresence.countries.map(c => c.name).join(', ')}, 
              we combine Silicon Valley innovation with Asian market expertise and European precision.
            </motion.p>
          </motion.div>
          
          <motion.div 
            className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.0 }}
          >
            <motion.h4 
              className="text-lg font-semibold text-white mb-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 1.1 }}
            >
              Integrated Ecosystem
            </motion.h4>
            <motion.p 
              className="text-white/80 text-xs leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 1.2 }}
            >
              Our specialized companies work in synergy, sharing resources and expertise 
              to deliver comprehensive solutions across all major industries.
            </motion.p>
          </motion.div>
        </div>
      </motion.div>
    </div>

    {/* Countries Grid - Editable */}
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.8 }}
    >
      <motion.h3 
        className="text-2xl font-bold text-white text-center mb-6"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 1.0 }}
      >
        Our Global Locations
      </motion.h3>
      
      {isEditing && (
        <div className="text-center mb-6">
          <button
            onClick={addCountry}
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
          >
            + Add Country
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {siteData.globalPresence.countries.map((country, index) => (
          <motion.div
            key={index}
            className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 hover:border-white/30 transition-all duration-300"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ 
              duration: 0.5, 
              delay: 1.2 + index * 0.05,
              type: "spring",
              stiffness: 100
            }}
          >
            {isEditing ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={country.flag}
                    onChange={(e) => updateCountry(index, 'flag', e.target.value)}
                    className="w-12 px-2 py-1 bg-white/20 border border-white/30 rounded text-white text-center text-xl"
                    placeholder="🇺🇸"
                  />
                  <input
                    type="text"
                    value={country.name}
                    onChange={(e) => updateCountry(index, 'name', e.target.value)}
                    className="flex-1 px-3 py-2 bg-white/20 border border-white/30 rounded text-white font-semibold"
                    placeholder="Country Name"
                  />
                </div>
                <textarea
                  value={country.description}
                  onChange={(e) => updateCountry(index, 'description', e.target.value)}
                  className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white text-sm"
                  rows={2}
                  placeholder="Country description"
                />
                <button
                  onClick={() => removeCountry(index)}
                  className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600 text-sm"
                >
                  Remove Country
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="text-2xl flex-shrink-0">{country.flag}</div>
                <div>
                  <div className="text-white font-medium text-sm">{country.name}</div>
                  <div className="text-white/60 text-xs">{country.description}</div>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>

    {/* Companies Grid - NOW EDITABLE */}
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1.0 }}
      className="mt-12"
    >
      <div className="flex justify-between items-center mb-6">
        <motion.h3 
          className="text-2xl font-bold text-white"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          The Paradox City Group
        </motion.h3>
        
        {isEditing && (
          <button
            onClick={addCompany}
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors text-sm"
          >
            + Add Company
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {siteData.globalPresence.companies.map((company, index) => (
          <motion.div
            key={index}
            className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10 hover:border-white/30 transition-all duration-300"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ 
              duration: 0.5, 
              delay: 1.4 + index * 0.05,
              type: "spring",
              stiffness: 100
            }}
          >
            {isEditing ? (
              <div className="flex items-center gap-2">
                <motion.div 
                  className="w-2 h-2 bg-blue-400 rounded-full flex-shrink-0"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.7, 1, 0.7]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.1
                  }}
                />
                <input
                  type="text"
                  value={company}
                  onChange={(e) => updateCompany(index, e.target.value)}
                  className="flex-1 bg-transparent border-none text-white font-medium text-xs focus:outline-none focus:ring-1 focus:ring-white/30 px-2 py-1 rounded"
                  placeholder="Company name"
                />
                <button
                  onClick={() => removeCompany(index)}
                  className="text-red-400 hover:text-red-300 text-xs px-2 py-1 rounded"
                  title="Remove company"
                >
                  ×
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <motion.div 
                  className="w-2 h-2 bg-blue-400 rounded-full flex-shrink-0"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.7, 1, 0.7]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.1
                  }}
                />
                <span className="text-white font-medium text-xs">{company}</span>
              </div>
            )}
          </motion.div>
        ))}
      </div>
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
          left: `${80 + i * 4}%`,
          animationDelay: `${i * 0.5}s`,
        }}
      />
    ))}
  </div>
</section>

        {/* CONTACT US SECTION */}
        <section id="contact" className="py-16 md:py-24 relative bg-black">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900/50 to-blue-900/30" />
          <div className="container-xxl relative z-10">
            {/* Edit Button */}
            {isEditing && (
              <button
                onClick={() => startEditing('contact')}
                className="absolute top-4 right-4 bg-yellow-500 text-black px-3 py-1 rounded text-sm"
              >
                Edit Contact
              </button>
            )}

            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                {currentEditingSection === 'contact' && isEditing ? (
                  <div className="space-y-4 bg-white/10 p-6 rounded-lg">
                    <input
                      type="text"
                      value={siteData.contact.title}
                      onChange={(e) => updateContact('title', e.target.value)}
                      className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white text-2xl font-bold text-center"
                      placeholder="Contact Title"
                    />
                    <textarea
                      value={siteData.contact.subtitle}
                      onChange={(e) => updateContact('subtitle', e.target.value)}
                      className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white text-center"
                      rows={2}
                      placeholder="Contact Subtitle"
                    />
                  </div>
                ) : (
                  <>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                      {siteData.contact.title}
                    </h2>
                    <p className="text-white/70 text-lg">
                      {siteData.contact.subtitle}
                    </p>
                  </>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Contact Information */}
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-white mb-6">Contact Information</h3>
                  
                  {isEditing ? (
                    <div className="space-y-4">
                      <div>
                        <label className="text-white text-sm mb-2 block">Email</label>
                        <input
                          type="email"
                          value={siteData.contact.contactInfo.email}
                          onChange={(e) => updateContactInfo('email', e.target.value)}
                          className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white"
                          placeholder="Email address"
                        />
                      </div>
                      <div>
                        <label className="text-white text-sm mb-2 block">Phone</label>
                        <input
                          type="text"
                          value={siteData.contact.contactInfo.phone}
                          onChange={(e) => updateContactInfo('phone', e.target.value)}
                          className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white"
                          placeholder="Phone number"
                        />
                      </div>
                      <div>
                        <label className="text-white text-sm mb-2 block">Address</label>
                        <input
                          type="text"
                          value={siteData.contact.contactInfo.address}
                          onChange={(e) => updateContactInfo('address', e.target.value)}
                          className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white"
                          placeholder="Address"
                        />
                      </div>
                      
                      <div className="pt-4 border-t border-white/20">
                        <h4 className="text-white font-semibold mb-3">Social Links</h4>
                        {Object.entries(siteData.contact.contactInfo.social).map(([platform, url]) => (
                          <div key={platform} className="mb-2">
                            <label className="text-white text-sm mb-1 block capitalize">{platform}</label>
                            <input
                              type="url"
                              value={url}
                              onChange={(e) => updateSocial(platform, e.target.value)}
                              className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded text-white text-sm"
                              placeholder={`${platform} URL`}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 text-white/80">
                        <span>📧</span>
                        <span>{siteData.contact.contactInfo.email}</span>
                      </div>
                      <div className="flex items-center gap-3 text-white/80">
                        <span>📞</span>
                        <span>{siteData.contact.contactInfo.phone}</span>
                      </div>
                      <div className="flex items-center gap-3 text-white/80">
                        <span>📍</span>
                        <span>{siteData.contact.contactInfo.address}</span>
                      </div>
                      
                      <div className="pt-6 border-t border-white/20">
                        <h4 className="text-white font-semibold mb-4">Follow Us</h4>
                        <div className="flex gap-4">
                          {Object.entries(siteData.contact.contactInfo.social).map(([platform, url]) => (
                            <a
                              key={platform}
                              href={url}
                              className="text-white/70 hover:text-white transition-colors capitalize"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {platform}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Contact Form (Read-only in admin) */}
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-white mb-6">Send us a Message</h3>
                  <div className="space-y-4 opacity-50">
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full px-3 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50"
                      disabled
                    />
                    <input
                      type="email"
                      placeholder="Your Email"
                      className="w-full px-3 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50"
                      disabled
                    />
                    <textarea
                      placeholder="Your Message"
                      rows={4}
                      className="w-full px-3 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 resize-none"
                      disabled
                    />
                    <button
                      className="w-full bg-white text-black py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                      disabled
                    >
                      Send Message
                    </button>
                  </div>
                  <p className="text-white/50 text-sm mt-4 text-center">
                    Contact form is functional on the main site
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Preview Notice */}
        {isEditing && (
          <div className="fixed bottom-4 right-4 bg-yellow-500 text-black px-4 py-2 rounded-lg z-50">
            ✏️ Edit Mode Active - Click Save when done
          </div>
        )}
      </main>
    </div>
  );
}