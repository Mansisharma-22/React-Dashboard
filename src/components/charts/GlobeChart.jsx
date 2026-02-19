// src/components/charts/GlobeChart.jsx
import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const GlobeChart = () => {
  const globeContainerRef = useRef();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const globeInstanceRef = useRef(null);
  const animationFrameRef = useRef(null);

  // Mock data
  const geoData = {
    US: 43, IN: 28, GB: 15, DE: 12, FR: 9,
    BR: 7, AU: 6, JP: 5, CA: 4, IT: 3
  };

  const getCountryCoordinates = (code) => {
    const coords = {
      US: { lat: 37.0902, lng: -95.7129 },
      IN: { lat: 20.5937, lng: 78.9629 },
      GB: { lat: 55.3781, lng: -3.4360 },
      DE: { lat: 51.1657, lng: 10.4515 },
      FR: { lat: 46.2276, lng: 2.2137 },
      BR: { lat: -14.2350, lng: -51.9253 },
      AU: { lat: -25.2744, lng: 133.7751 },
      JP: { lat: 36.2048, lng: 138.2529 },
      CA: { lat: 56.1304, lng: -106.3468 },
      IT: { lat: 41.8719, lng: 12.5674 }
    };
    return coords[code] || { lat: 0, lng: 0 };
  };

  useEffect(() => {
    let isMounted = true;
    let cleanupScheduled = false;

    const initGlobe = async () => {
      try {
        // Dynamically import globe.gl
        const { default: Globe } = await import('globe.gl');
        
        if (!isMounted || !globeContainerRef.current) return;

        // Clear container
        globeContainerRef.current.innerHTML = '';
        setIsLoading(true);
        setError(null);

        // Create points
        const points = Object.entries(geoData).map(([countryCode, value]) => {
          const coords = getCountryCoordinates(countryCode);
          return {
            lat: coords.lat,
            lng: coords.lng,
            value: value,
            color: new THREE.Color(`hsl(${240 - (value * 2)}, 70%, 60%)`),
            size: 0.3 + (value / 25)
          };
        });

        // Create globe instance
        const globe = new Globe();
        globeInstanceRef.current = globe;

        // Configure
        globe
          .globeImageUrl('https://unpkg.com/three-globe@2.27.3/example/img/earth-night.jpg')
          .pointsData(points)
          .pointLat('lat')
          .pointLng('lng')
          .pointColor('color')
          .pointRadius('size');

        // Set size
        const updateSize = () => {
          if (globeContainerRef.current && globe) {
            globe.width(globeContainerRef.current.offsetWidth);
            globe.height(globeContainerRef.current.offsetHeight);
          }
        };
        updateSize();

        // Get renderer
        const renderer = globe.renderer();
        if (!renderer || !renderer.domElement) {
          throw new Error('Renderer failed to initialize');
        }

        // Add to DOM
        globeContainerRef.current.appendChild(renderer.domElement);
        if (isMounted) setIsLoading(false);

        // Animation
        const animate = () => {
          if (globe.scene()) {
            globe.scene().rotation.y += 0.002;
          }
          if (isMounted && !cleanupScheduled) {
            animationFrameRef.current = requestAnimationFrame(animate);
          }
        };
        animate();

        // Resize handler
        const handleResize = () => updateSize();
        window.addEventListener('resize', handleResize);

        // Cleanup function
        const cleanup = () => {
          cleanupScheduled = true;
          if (animationFrameRef.current) {
            cancelAnimationFrame(animationFrameRef.current);
          }
          if (globeInstanceRef.current) {
            const r = globeInstanceRef.current.renderer();
            if (r) r.dispose();
            globeInstanceRef.current = null;
          }
          window.removeEventListener('resize', handleResize);
          if (globeContainerRef.current) {
            // Safe removal
            if (renderer.domElement.parentNode === globeContainerRef.current) {
              globeContainerRef.current.removeChild(renderer.domElement);
            }
            globeContainerRef.current.innerHTML = '';
          }
        };

        // Store cleanup for useEffect return
        if (isMounted) {
          window.cleanupGlobe = cleanup;
        }

      } catch (err) {
        if (isMounted) {
          console.error('Globe error:', err);
          setError(err.message);
          setIsLoading(false);
        }
      }
    };

    initGlobe();

    return () => {
      isMounted = false;
      cleanupScheduled = true;
      if (window.cleanupGlobe) {
        window.cleanupGlobe();
        delete window.cleanupGlobe;
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  if (error) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
        <div className="text-center py-12">
          <div className="text-red-500 mb-2">🌍</div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-1">Globe Failed to Load</h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm">Showing data instead</p>
        </div>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-2">
          {Object.entries(geoData).map(([country, value]) => (
            <div key={country} className="flex justify-between text-xs">
              <span className="text-gray-600 dark:text-gray-400">{country}</span>
              <span className="font-medium text-gray-800 dark:text-white">{value}%</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Global Traffic</h3>
      </div>
      
      <div 
        ref={globeContainerRef} 
        className="h-80 rounded-lg overflow-hidden relative bg-black/5 dark:bg-black/20"
        style={{ minHeight: '320px' }}
      >
        {(isLoading || !globeContainerRef.current?.children.length) && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-500 mx-auto"></div>
              <p className="mt-2 text-gray-600 dark:text-gray-400 text-sm">
                {isLoading ? 'Loading interactive globe...' : 'Initializing...'}
              </p>
            </div>
          </div>
        )}
      </div>
      
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-2">
        {Object.entries(geoData).map(([country, value]) => (
          <div key={country} className="flex justify-between text-xs">
            <span className="text-gray-600 dark:text-gray-400">{country}</span>
            <span className="font-medium text-gray-800 dark:text-white">{value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GlobeChart;