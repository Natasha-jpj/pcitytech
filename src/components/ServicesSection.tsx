"use client";

import { useRef, useEffect, useState } from "react";

interface Service {
  slug: string;
  title: string;
  blurb: string;
  color: string;
  video: string;
}

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  
  // State for services
  const [services, setServices] = useState<Service[]>([]);
  const [currentServiceIndex, setCurrentServiceIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [videoErrors, setVideoErrors] = useState<Record<string, boolean>>({});

  // Load services from localStorage or use defaults
  useEffect(() => {
    const loadServices = () => {
      const savedData = localStorage.getItem('site-data');
      if (savedData) {
        try {
          const siteData = JSON.parse(savedData);
          const adminServices = siteData?.services || [];
          
          const mappedServices: Service[] = adminServices.map((service: any, index: number) => ({
            slug: service.slug || `service-${index}`,
            title: service.title || "Service",
            blurb: service.blurb || "Service description",
            color: service.color || getDefaultColor(index),
            video: getVideoForService(service.slug || `service-${index}`)
          }));

          const finalServices = mappedServices.length > 0 ? mappedServices : getDefaultServices();
          setServices(finalServices);
        } catch (error) {
          console.error('Error loading services:', error);
          setServices(getDefaultServices());
        }
      } else {
        setServices(getDefaultServices());
      }
    };

    loadServices();
    window.addEventListener('storage', loadServices);
    return () => window.removeEventListener('storage', loadServices);
  }, []);

  // Helper function to get default colors
  const getDefaultColor = (index: number): string => {
    const colors = [
      "#ff6b6b", "#feca57", "#54a0ff", "#10ac84", 
      "#5f27cd", "#1dd1a1", "#ff9ff3", "#00d2d3"
    ];
    return colors[index % colors.length];
  };

  // Map service slugs to video files
  const getVideoForService = (slug: string): string => {
    const videoMap: Record<string, string> = {
      "events": "/events.mp4",
      "construction": "/construction.mp4", 
      "hospitality": "/hospitality.mp4",
      "agro": "/agro.mp4",
      "marketing": "/marketing.mp4",
      "tech": "/tech.mp4",
      "trading": "/trading.mp4",
      "media": "/media.mp4",
      "service-0": "/events.mp4",
      "service-1": "/construction.mp4",
      "service-2": "/hospitality.mp4",
      "service-3": "/agro.mp4",
      "service-4": "/marketing.mp4",
      "service-5": "/tech.mp4",
      "service-6": "/trading.mp4"
    };
    return videoMap[slug] || `/videos/${slug}.mp4`;
  };

  // Default services
  const getDefaultServices = (): Service[] => [
    {
      slug: "events",
      title: "Events Management",
      blurb: "Delivering unforgettable experiences across the globe.",
      color: "#ff6b6b",
      video: "/events.mp4"
    },
    {
      slug: "construction",
      title: "Construction",
      blurb: "Building sustainable infrastructure for tomorrow.",
      color: "#feca57",
      video: "/construction.mp4"
    },
    {
      slug: "hospitality",
      title: "Hospitality",
      blurb: "Redefining luxury and comfort through service excellence.",
      color: "#54a0ff",
      video: "/hospitality.mp4"
    },
    {
      slug: "agro",
      title: "Agriculture",
      blurb: "Organic ecosystem from farmers to consumers; fertilizer & biogas.",
      color: "#10ac84",
      video: "/agro.mp4"
    },
    {
      slug: "marketing",
      title: "Marketing",
      blurb: "Transforming brands with creative strategies that work.",
      color: "#5f27cd",
      video: "/marketing.mp4"
    },
    {
      slug: "tech",
      title: "Technology",
      blurb: "Innovative digital solutions that move industries forward.",
      color: "#1dd1a1",
      video: "/tech.mp4"
    },
    {
      slug: "trading",
      title: "Trading",
      blurb: "Connecting global markets through smart trade systems.",
      color: "#ff9ff3",
      video: "/trading.mp4"
    }
  ];

  const currentService = services[currentServiceIndex];

  // Video refs management
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  // Handle video errors
  const handleVideoError = (slug: string) => {
    console.error(`Video failed to load: ${slug}`);
    setVideoErrors(prev => ({ ...prev, [slug]: true }));
  };

  // Handle video load
  const handleVideoLoad = (slug: string) => {
    console.log(`Video loaded successfully: ${slug}`);
    setVideoErrors(prev => ({ ...prev, [slug]: false }));
  };

  // Play video when it becomes current
  useEffect(() => {
    if (!currentService) return;

    const currentVideo = videoRefs.current[currentService.slug];
    if (currentVideo && !videoErrors[currentService.slug]) {
      currentVideo.currentTime = 0;
      currentVideo.play().catch(error => {
        console.warn('Auto-play failed:', error);
        handleVideoError(currentService.slug);
      });
    }

    // Pause all other videos
    Object.keys(videoRefs.current).forEach(slug => {
      const video = videoRefs.current[slug];
      if (video && slug !== currentService.slug) {
        video.pause();
        video.currentTime = 0;
      }
    });
  }, [currentService, videoErrors]);

  // Simple navigation functions
  const nextService = () => {
    if (isAnimating || services.length === 0) return;
    setIsAnimating(true);
    setCurrentServiceIndex((prev) => (prev + 1) % services.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const prevService = () => {
    if (isAnimating || services.length === 0) return;
    setIsAnimating(true);
    setCurrentServiceIndex((prev) => (prev - 1 + services.length) % services.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToService = (index: number) => {
    if (isAnimating || index === currentServiceIndex) return;
    setIsAnimating(true);
    setCurrentServiceIndex(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  // Get visible services for the carousel
  const getVisibleServices = () => {
    if (services.length === 0) return [];
    
    const visible = [];
    const total = services.length;
    
    // Previous services
    for (let i = 2; i > 0; i--) {
      const index = (currentServiceIndex - i + total) % total;
      visible.push({ service: services[index], position: `left-${i}` });
    }
    
    // Current service
    visible.push({ service: services[currentServiceIndex], position: 'current' });
    
    // Next services
    for (let i = 1; i <= 2; i++) {
      const index = (currentServiceIndex + i) % total;
      visible.push({ service: services[index], position: `right-${i}` });
    }
    
    return visible;
  };

  const getTransform = (position: string) => {
    switch (position) {
      case 'current':
        return 'translate-x-0 scale-100 z-50 opacity-100';
      case 'right-1':
        return 'translate-x-40 scale-95 z-40 opacity-80';
      case 'right-2':
        return 'translate-x-80 scale-90 z-30 opacity-60';
      case 'left-1':
        return '-translate-x-40 scale-95 z-40 opacity-80';
      case 'left-2':
        return '-translate-x-80 scale-90 z-30 opacity-60';
      default:
        return 'translate-x-0 scale-100 opacity-100';
    }
  };

  if (services.length === 0) {
    return (
      <section id="services" className="py-16 relative overflow-hidden min-h-screen">
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-center bg-no-repeat bg-fixed"
            style={{ backgroundImage: "url('/about-bg.jpg')" }}
          />
          <div className="absolute inset-0 bg-black/70 backdrop-blur-[1px]" />
        </div>
        <div className="container mx-auto px-4 relative z-10 flex items-center justify-center min-h-[80vh]">
          <div className="text-center">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">Our Services</h2>
            <p className="text-white/70 text-lg">Loading services...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="services" ref={sectionRef} className="py-16 relative overflow-hidden min-h-screen">
      {/* Background Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat bg-fixed"
          style={{ backgroundImage: "url('/about-bg.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/70 backdrop-blur-[1px]" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center justify-center min-h-[80vh]">
          {/* Title */}
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Our Services
            </h2>
            <div className="space-y-2 mx-auto w-fit">
              <div className="w-20 h-0.5 bg-white/60 mx-auto"></div>
              <div className="w-16 h-0.5 bg-white/40 mx-auto"></div>
              <div className="w-12 h-0.5 bg-white/20 mx-auto"></div>
            </div>
          </div>

          {/* Stacked Cards Container */}
          <div className="w-full max-w-6xl mx-auto relative h-[450px] mb-12">
            {getVisibleServices().map(({ service, position }) => {
              const isCurrent = position === 'current';
              const hasVideoError = videoErrors[service.slug];
              
              return (
                <div
                  key={service.slug}
                  className={`absolute top-0 left-0 right-0 transition-all duration-500 ease-out ${getTransform(position)}`}
                  style={{
                    width: '380px',
                    height: '450px',
                    margin: '0 auto',
                  }}
                >
                  {/* Single Card */}
                  <div className="relative w-full h-full bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 overflow-hidden shadow-2xl">
                    
                    {/* Video Background with Fallback */}
                    <div className="absolute inset-0 overflow-hidden">
                      {/* Video Element */}
                      {!hasVideoError && (
                        <video
                          ref={el => {
                            videoRefs.current[service.slug] = el;
                          }}
                          src={service.video}
                          loop
                          muted
                          playsInline
                          preload="auto"
                          className="absolute inset-0 w-full h-full object-cover"
                          onError={() => handleVideoError(service.slug)}
                          onLoadedData={() => handleVideoLoad(service.slug)}
                          style={{
                            opacity: isCurrent ? 1 : 0.7
                          }}
                        />
                      )}
                      
                      {/* Color Fallback Background - Only show if video fails */}
                      <div 
                        className="absolute inset-0 transition-all duration-500"
                        style={{ 
                          backgroundColor: service.color,
                          opacity: hasVideoError ? 1 : 0
                        }}
                      />
                      
                      {/* REMOVED: Gradient Overlay that was causing the blue tint */}
                      {/* You can add a subtle dark overlay if videos are too bright */}
                      <div 
                        className="absolute inset-0 bg-black/20 transition-all duration-500"
                        style={{
                          opacity: isCurrent ? 0.3 : 
                                  position.includes('left-1') || position.includes('right-1') ? 0.4 : 0.5
                        }}
                      />
                    </div>

                    {/* Content */}
                    <div className="relative z-10 p-8 h-full flex flex-col justify-center text-center">
                      <div className="space-y-6">
                        {/* Service Title */}
                        <h3 
                          className="text-3xl font-bold text-white transition-all duration-500"
                          style={{ 
                            opacity: isCurrent ? 1 : 
                                    position.includes('left-1') || position.includes('right-1') ? 0.9 : 0.7
                          }}
                        >
                          {service.title}
                        </h3>
                        
                        {/* Service Description */}
                        <p 
                          className="text-white/80 leading-relaxed text-base transition-all duration-500"
                          style={{ 
                            opacity: isCurrent ? 1 : 
                                    position.includes('left-1') || position.includes('right-1') ? 0.8 : 0.6
                          }}
                        >
                          {service.blurb}
                        </p>

                        {/* Video Error Message */}
                        {isCurrent && hasVideoError && (
                          <div className="text-white/60 text-sm mt-2">
                            Video unavailable - showing preview
                          </div>
                        )}

                        {/* Current Service Indicator */}
                        {isCurrent && (
                          <div className="flex justify-center gap-2 mt-6">
                            {services.map((s, index) => (
                              <button
                                key={s.slug}
                                onClick={() => goToService(index)}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                  currentServiceIndex === index 
                                    ? 'bg-white scale-110' 
                                    : 'bg-white/40 hover:bg-white/60'
                                }`}
                                title={s.title}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Navigation Arrows */}
            <div className="absolute -bottom-20 left-1/2 transform -translate-x-1/2 z-50">
              <div className="flex items-center gap-8 bg-black/40 backdrop-blur-sm rounded-full px-6 py-4 border border-white/20">
                <button
                  onClick={prevService}
                  disabled={isAnimating}
                  className="group flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all duration-300 hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <span className="text-xl group-hover:-translate-x-1 transition-transform">←</span>
                  <span className="text-base">Previous</span>
                </button>

                <div className="text-white/80 text-base font-medium min-w-16 text-center">
                  {currentServiceIndex + 1} / {services.length}
                </div>

                <button
                  onClick={nextService}
                  disabled={isAnimating}
                  className="group flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all duration-300 hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <span className="text-base">Next</span>
                  <span className="text-xl group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Service Selector */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mt-20">
            {services.map((service, index) => (
              <button
                key={service.slug}
                onClick={() => goToService(index)}
                disabled={isAnimating}
                className={`p-4 rounded-xl backdrop-blur-sm border transition-all duration-300 ${
                  currentServiceIndex === index
                    ? 'bg-white/20 border-white/40 scale-105'
                    : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                } ${isAnimating ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <div className="text-center">
                  <div className="text-white text-sm font-medium truncate">
                    {service.title.split(' ')[0]}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}