// // components/Hero3D.tsx
// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import * as THREE from "three";
// import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
// import { gsap } from "gsap";

// export default function Hero3D() {
//   const containerRef = useRef<HTMLDivElement>(null);
//   const reqRef = useRef<number | null>(null);
//   const [isLoaded, setIsLoaded] = useState(false);

//   useEffect(() => {
//     const container = containerRef.current;
//     if (!container) return;

//     // ... your existing Three.js setup code ...

//     // After scene is set up
//     setTimeout(() => setIsLoaded(true), 100);

//     // ... rest of your code ...

//   }, []);

//   return (
//     <>
//       <div ref={containerRef} className="absolute inset-0 -z-10" />
//       {!isLoaded && (
//         <div className="absolute inset-0 -z-10 bg-black" />
//       )}
//     </>
//   );
// }