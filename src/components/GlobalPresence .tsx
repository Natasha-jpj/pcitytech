"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import * as THREE from "three";

interface Country {
  name: string;
  flag: string;
  description: string;
}

interface SiteData {
  globalPresence: {
    title: string;
    subtitle: string;
    countries: Country[];
    companies: string[];
  };
}

export default function GlobalPresence() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isInView = useInView(sectionRef, { once: false, margin: "-100px" });
  const [isLoaded, setIsLoaded] = useState(false);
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

  // Use admin data or fallbacks
  const globalData = siteData?.globalPresence || {
    title: "Global Presence",
    subtitle: "13 companies spanning 5 countries, delivering excellence across diverse industries",
    countries: [
      { name: "USA", flag: "🇺🇸", description: "Strategic partnerships and innovation hub" },
      { name: "Nepal", flag: "🇳🇵", description: "Headquarters and primary operations" },
      { name: "India", flag: "🇮🇳", description: "Technology and trading partnerships" },
      { name: "Estonia", flag: "🇪🇪", description: "European operations and tech hub" },
      { name: "China", flag: "🇨🇳", description: "Manufacturing and market expansion" }
    ],
    companies: [
      "Paradox Events", "Paradox Construction", "Paradox Hospitality", 
      "Paradox Trading", "Paradox Media", "Paradox Marketing", 
      "Paradox Agro", "Paradox Technology", "Paradox Innovations",
      "Paradox Logistics", "Paradox Real Estate", "Paradox Energy",
      "Paradox Foundation"
    ]
  };

  // Map countries to 3D positions
  const countryPositions = {
    "USA": { x: -0.5, y: 0.3, z: 0.8 },
    "Nepal": { x: 0.6, y: 0.1, z: 0.7 },
    "India": { x: 0.5, y: 0.05, z: 0.8 },
    "Estonia": { x: 0.2, y: 0.4, z: 0.9 },
    "China": { x: 0.7, y: 0.2, z: 0.6 },
    "UAE": { x: 0.4, y: 0.1, z: 0.7 },
    "Japan": { x: 0.8, y: 0.3, z: 0.5 },
    "Australia": { x: 0.8, y: -0.4, z: 0.6 }
  };

  useEffect(() => {
    if (!canvasRef.current || !isInView) return;

    let animationId: number;
    let globe: THREE.Mesh;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true
    });

    renderer.setSize(600, 600);
    renderer.setClearColor(0x000000, 0);

    // Enhanced lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight1 = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight1.position.set(5, 3, 5);
    scene.add(directionalLight1);

    const directionalLight2 = new THREE.DirectionalLight(0xffffff, 0.3);
    directionalLight2.position.set(-5, -3, -5);
    scene.add(directionalLight2);

    // Create globe - BIGGER SIZE
    const geometry = new THREE.SphereGeometry(2, 64, 64);
    
    // Load Earth texture
    const textureLoader = new THREE.TextureLoader();
    textureLoader.load(
      '/earth_dark.jpg',
      (texture) => {
        const material = new THREE.MeshPhongMaterial({
          map: texture,
          specular: new THREE.Color(0x333333),
          shininess: 10,
          transparent: true,
          opacity: 1
        });

        globe = new THREE.Mesh(geometry, material);
        scene.add(globe);

        // Add glowing atmosphere
        const atmosphereGeometry = new THREE.SphereGeometry(2.03, 64, 64);
        const atmosphereMaterial = new THREE.MeshBasicMaterial({
          color: 0x4a90e2,
          transparent: true,
          opacity: 0.1
        });
        const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
        scene.add(atmosphere);

        // Add country markers - WHITE DOTS
        globalData.countries.forEach(country => {
          const position = countryPositions[country.name as keyof typeof countryPositions] || { x: 0, y: 0, z: 1 };
          
          const markerGeometry = new THREE.SphereGeometry(0.1, 16, 16);
          const markerMaterial = new THREE.MeshBasicMaterial({ 
            color: 0xffffff, // WHITE COLOR
            transparent: true,
            opacity: 0.9
          });
          const marker = new THREE.Mesh(markerGeometry, markerMaterial);
          
          // Position marker on globe surface
          marker.position.set(
            position.x * 2,
            position.y * 2, 
            position.z * 2
          );
          
          scene.add(marker);

          // Add pulsing animation to markers
          const pulseMarker = () => {
            const scale = 1 + Math.sin(Date.now() * 0.003) * 0.5;
            marker.scale.set(scale, scale, scale);
          };

          // Store pulse function for animation loop
          marker.userData.pulse = pulseMarker;
        });

        setIsLoaded(true);
      },
      undefined,
      (error) => {
        console.error('Error loading texture:', error);
        // Fallback material if texture fails to load
        const material = new THREE.MeshPhongMaterial({
          color: 0x4a90e2,
          specular: 0x555555,
          shininess: 30
        });
        globe = new THREE.Mesh(geometry, material);
        scene.add(globe);
        setIsLoaded(true);
      }
    );

    camera.position.z = 5;

    // Animation function
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Rotate globe continuously
      if (globe) {
        globe.rotation.y += 0.005;
      }

      // Pulse country markers
      scene.children.forEach(child => {
        if (child.userData.pulse) {
          child.userData.pulse();
        }
      });

      renderer.render(scene, camera);
    };

    // Start animation
    animate();

    // Handle resize
    const handleResize = () => {
      const container = canvasRef.current?.parentElement;
      if (container) {
        const size = Math.min(container.clientWidth, 600);
        renderer.setSize(size, size);
        camera.aspect = 1;
        camera.updateProjectionMatrix();
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      renderer.dispose();
      geometry.dispose();
    };
  }, [isInView, globalData.countries]);

  return (
    <section 
      id="global-presence" 
      ref={sectionRef}
      className="py-20 relative overflow-hidden min-h-screen"
    >
      {/* Background Image - Same as About */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat bg-fixed"
          style={{ backgroundImage: "url('/about-bg.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/70 backdrop-blur-[1px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8 }}
          >
            {globalData.title}
          </motion.h2>
          <motion.p
            className="text-lg text-white/80 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {globalData.subtitle}
          </motion.p>
        </div>

        {/* Globe Section */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-16">
          {/* Three.js Globe Container */}
          <motion.div 
            className="flex-1 flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <div className="relative">
              <canvas 
                ref={canvasRef} 
                className="w-full max-w-[600px] h-auto"
              />
              
              {/* Loading State */}
              {!isLoaded && (
                <motion.div 
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-white text-base bg-black/50 rounded-lg px-4 py-2">
                    Loading Globe...
                  </div>
                </motion.div>
              )}

              {/* Country Labels */}
              <div className="absolute inset-0 pointer-events-none">
                {globalData.countries.map((country, index) => {
                  const position = countryPositions[country.name as keyof typeof countryPositions] || { x: 0, y: 0, z: 1 };
                  return (
                    <motion.div
                      key={country.name}
                      className="absolute bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap border border-white/30"
                      style={{
                        left: `${50 + position.x * 25}%`,
                        top: `${50 - position.y * 25}%`,
                      }}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={isLoaded && isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                      transition={{ 
                        duration: 0.5, 
                        delay: 1 + index * 0.1,
                        type: "spring",
                        stiffness: 100
                      }}
                      whileHover={{ scale: 1.1, backgroundColor: "rgba(0,0,0,0.9)" }}
                    >
                      {country.name}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Company Information - Moved closer to globe */}
          <motion.div 
            className="flex-1 max-w-lg lg:ml-4"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.h3 
              className="text-2xl font-bold text-white mb-4"
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              Our Global Network
            </motion.h3>
            <div className="space-y-3">
              <motion.div 
                className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.9 }}
                whileHover={{ 
                  scale: 1.02,
                  backgroundColor: "rgba(255,255,255,0.15)",
                  transition: { duration: 0.2 }
                }}
              >
                <motion.h4 
                  className="text-lg font-semibold text-white mb-2"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.4, delay: 1.0 }}
                >
                  Strategic Locations
                </motion.h4>
                <motion.p 
                  className="text-white/80 text-xs leading-relaxed"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.4, delay: 1.1 }}
                >
                  With operations in {globalData.countries.map(c => c.name).join(', ')}, we combine 
                  Silicon Valley innovation with Asian market expertise and European precision.
                </motion.p>
              </motion.div>
              
              <motion.div 
                className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 1.0 }}
                whileHover={{ 
                  scale: 1.02,
                  backgroundColor: "rgba(255,255,255,0.15)",
                  transition: { duration: 0.2 }
                }}
              >
                <motion.h4 
                  className="text-lg font-semibold text-white mb-2"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.4, delay: 1.1 }}
                >
                  Integrated Ecosystem
                </motion.h4>
                <motion.p 
                  className="text-white/80 text-xs leading-relaxed"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.4, delay: 1.2 }}
                >
                  Our {globalData.companies.length} specialized companies work in synergy, sharing resources and expertise 
                  to deliver comprehensive solutions across all major industries.
                </motion.p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Companies Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <motion.h3 
            className="text-2xl font-bold text-white text-center mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6, delay: 1.0 }}
          >
            The Paradox City Group
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {globalData.companies.map((company, index) => (
              <motion.div
                key={company}
                className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10 hover:border-white/30 transition-all duration-300"
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.9 }}
                transition={{ 
                  duration: 0.5, 
                  delay: 1.2 + index * 0.05,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  scale: 1.05,
                  backgroundColor: "rgba(255,255,255,0.08)",
                  transition: { duration: 0.2 }
                }}
              >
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
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Section Removed */}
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
  );
}