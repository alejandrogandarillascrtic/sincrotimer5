
import React from 'react';

const LogoCRTIC: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`flex flex-col items-center ${className}`}>
    <svg width="120" height="100" viewBox="0 0 240 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Fila superior de círculos */}
      <circle cx="40" cy="40" r="35" fill="#FF4500" />
      <circle cx="120" cy="40" r="35" fill="#FF4500" />
      <circle cx="200" cy="40" r="35" fill="#FF4500" />
      {/* Fila inferior de círculos */}
      <circle cx="120" cy="120" r="35" fill="#FF4500" />
      <circle cx="200" cy="120" r="35" fill="#FF4500" />
      {/* Líneas verticales a la izquierda */}
      <rect x="5" y="85" width="4" height="70" fill="#FF4500" />
      <rect x="25" y="85" width="2" height="70" fill="#FF4500" />
      <rect x="35" y="85" width="2" height="70" fill="#FF4500" />
      <rect x="45" y="85" width="2" height="70" fill="#FF4500" />
      <rect x="55" y="85" width="2" height="70" fill="#FF4500" />
      <rect x="65" y="85" width="2" height="70" fill="#FF4500" />
      <rect x="75" y="85" width="2" height="70" fill="#FF4500" />
      <rect x="230" y="85" width="4" height="70" fill="#FF4500" />
    </svg>
    <div className="mt-4 text-[#FF4500] text-5xl font-bold tracking-[0.4em] ml-[0.4em]">
      CRTIC
    </div>
  </div>
);

export default LogoCRTIC;
