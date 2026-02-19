// src/components/charts/GeoMap.jsx
import React from 'react';
import { geoData } from '../../utils/mockData';

// Simplified world map paths (US, India, UK, Germany, France, Brazil, Australia, Japan, Canada, Italy)
const countryPaths = {
  US: "M385.5,186.5 L388.5,186.5 L390.5,187.5 L391.5,188.5 L392.5,189.5 L393.5,190.5 L394.5,191.5 L395.5,192.5 L396.5,193.5 L397.5,194.5 L398.5,195.5 L399.5,196.5 L400.5,197.5 L401.5,198.5 L402.5,199.5 L403.5,200.5 L404.5,201.5 L405.5,202.5 L406.5,203.5 L407.5,204.5 L408.5,205.5 L409.5,206.5 L410.5,207.5 L411.5,208.5 L412.5,209.5 L413.5,210.5 L414.5,211.5 L415.5,212.5 L416.5,213.5 L417.5,214.5 L418.5,215.5 L419.5,216.5 L420.5,217.5 L421.5,218.5 L422.5,219.5 L423.5,220.5 L424.5,221.5 L425.5,222.5 L426.5,223.5 L427.5,224.5 L428.5,225.5 L429.5,226.5 L430.5,227.5 L431.5,228.5 L432.5,229.5 L433.5,230.5 L434.5,231.5 L435.5,232.5 L436.5,233.5 L437.5,234.5 L438.5,235.5 L439.5,236.5 L440.5,237.5 L441.5,238.5 L442.5,239.5 L443.5,240.5 L444.5,241.5 L445.5,242.5 L446.5,243.5 L447.5,244.5 L448.5,245.5 L449.5,246.5 L450.5,247.5 L451.5,248.5 L452.5,249.5 L453.5,250.5 L454.5,251.5 L455.5,252.5 L456.5,253.5 L457.5,254.5 L458.5,255.5 L459.5,256.5 L460.5,257.5 L461.5,258.5 L462.5,259.5 L463.5,260.5 L464.5,261.5 L465.5,262.5 L466.5,263.5 L467.5,264.5 L468.5,265.5 L469.5,266.5 L470.5,267.5 L471.5,268.5 L472.5,269.5 L473.5,270.5 L474.5,271.5 L475.5,272.5 L476.5,273.5 L477.5,274.5 L478.5,275.5 L479.5,276.5 L480.5,277.5 L481.5,278.5 L482.5,279.5 L483.5,280.5 L484.5,281.5 L485.5,282.5 L486.5,283.5 L487.5,284.5 L488.5,285.5 L489.5,286.5 L490.5,287.5 L491.5,288.5 L492.5,289.5 L493.5,290.5 L494.5,291.5 L495.5,292.5 L496.5,293.5 L497.5,294.5 L498.5,295.5 L499.5,296.5 L500.5,297.5",
  // ... (other countries would have paths, but for brevity we'll simulate)
};

const GeoMap = () => {
  const maxValue = Math.max(...Object.values(geoData));
  
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Global Traffic Distribution</h3>
        <div className="flex space-x-2">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-indigo-500 rounded-full mr-1"></div>
            <span className="text-xs text-gray-600 dark:text-gray-400">High</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-indigo-300 rounded-full mr-1"></div>
            <span className="text-xs text-gray-600 dark:text-gray-400">Medium</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-indigo-100 rounded-full mr-1"></div>
            <span className="text-xs text-gray-600 dark:text-gray-400">Low</span>
          </div>
        </div>
      </div>
      
      <div className="relative h-64">
        {/* Simplified world map container */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl font-bold text-indigo-600 dark:text-indigo-400">🌎</div>
            <p className="mt-2 text-gray-600 dark:text-gray-400">Interactive map would appear here</p>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">Showing traffic from 10 countries</p>
          </div>
        </div>
        
        {/* Country markers */}
        {Object.entries(geoData).map(([country, value], index) => {
          const intensity = (value / maxValue) * 100;
          const size = 20 + (intensity * 0.5);
          const left = 20 + (index * 15) % 80;
          const top = 30 + (index * 10) % 60;
          
          return (
            <div
              key={country}
              className="absolute rounded-full flex items-center justify-center text-white font-bold text-xs"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: `${size}px`,
                height: `${size}px`,
                backgroundColor: `rgba(99, 102, 241, ${0.3 + (intensity / 100) * 0.7})`,
                transform: 'translate(-50%, -50%)',
              }}
              title={`${country}: ${value}%`}
            >
              {value}
            </div>
          );
        })}
      </div>
      
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-3">
        {Object.entries(geoData).map(([country, value]) => (
          <div key={country} className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">{country}</span>
            <span className="font-medium text-gray-800 dark:text-white">{value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GeoMap;