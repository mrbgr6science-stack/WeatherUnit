export function RealisticWaterCycleGraphic() {
  return (
    <svg className="w-full h-full" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
      <defs>
        {/* Gradients for realistic effects */}
        <linearGradient id="skyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#87CEEB', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#E0F6FF', stopOpacity: 1 }} />
        </linearGradient>
        <linearGradient id="seaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#4A90E2', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#2E5C8A', stopOpacity: 1 }} />
        </linearGradient>
        <linearGradient id="mountainGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#8B7355', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#5C4A3A', stopOpacity: 1 }} />
        </linearGradient>
        <linearGradient id="riverGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{ stopColor: '#6BA3D4', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#4A90E2', stopOpacity: 1 }} />
        </linearGradient>
      </defs>

      {/* Sky background */}
      <rect x="0" y="0" width="800" height="450" fill="url(#skyGradient)" />

      {/* Sun */}
      <g className="animate-pulse">
        <circle cx="120" cy="80" r="45" fill="#FDB813" opacity="0.9" />
        <circle cx="120" cy="80" r="50" fill="#FDB813" opacity="0.3" />
      </g>

      {/* Mountains */}
      <g>
        <polygon points="500,450 600,250 700,450" fill="url(#mountainGradient)" />
        <polygon points="550,450 650,200 750,450" fill="url(#mountainGradient)" opacity="0.8" />
        <polygon points="600,300 650,200 700,300" fill="#FFFFFF" opacity="0.7" />
      </g>

      {/* Ground/land */}
      <rect x="0" y="450" width="800" height="150" fill="#8FBC8F" />

      {/* Sea/Lake */}
      <ellipse cx="200" cy="500" rx="150" ry="80" fill="url(#seaGradient)" />
      
      {/* River flowing from mountain */}
      <path 
        d="M 650 450 Q 600 470, 550 480 Q 500 490, 450 495 Q 400 500, 350 502 Q 300 503, 250 502 Q 220 501, 200 500" 
        fill="url(#riverGradient)" 
        stroke="#4A90E2" 
        strokeWidth="2"
      />

      {/* Evaporation arrows and vapor */}
      <g opacity="0.7">
        {/* Evaporation from sea */}
        <path d="M 180 480 Q 185 450, 190 420" stroke="#06B6D4" strokeWidth="3" fill="none" markerEnd="url(#arrowblue)" strokeDasharray="5,5" className="animate-pulse" />
        <path d="M 220 485 Q 225 455, 230 425" stroke="#06B6D4" strokeWidth="3" fill="none" markerEnd="url(#arrowblue)" strokeDasharray="5,5" className="animate-pulse" style={{ animationDelay: '0.3s' }} />
        
        {/* Small water droplets rising */}
        <circle cx="185" cy="460" r="3" fill="#06B6D4" className="animate-float" />
        <circle cx="225" cy="465" r="3" fill="#06B6D4" className="animate-float" style={{ animationDelay: '0.5s' }} />
      </g>

      {/* Clouds */}
      <g className="animate-cloud-drift">
        {/* Left cloud */}
        <ellipse cx="250" cy="150" rx="50" ry="35" fill="#E5E7EB" />
        <ellipse cx="300" cy="140" rx="55" ry="40" fill="#D1D5DB" />
        <ellipse cx="350" cy="155" rx="50" ry="35" fill="#E5E7EB" />
        
        {/* Right cloud (rain cloud) */}
        <ellipse cx="550" cy="180" rx="45" ry="30" fill="#9CA3AF" />
        <ellipse cx="600" cy="170" rx="50" ry="35" fill="#6B7280" />
        <ellipse cx="650" cy="185" rx="45" ry="30" fill="#9CA3AF" />
      </g>

      {/* Condensation arrows */}
      <g>
        <path d="M 240 390 Q 260 330, 280 180" stroke="#3B82F6" strokeWidth="3" fill="none" markerEnd="url(#arrowblue2)" strokeDasharray="5,5" />
      </g>

      {/* Precipitation (rain) */}
      <g>
        <line x1="570" y1="220" x2="565" y2="280" stroke="#3B82F6" strokeWidth="4" className="animate-rain-fall" style={{ animationDelay: '0s' }} />
        <line x1="600" y1="215" x2="595" y2="275" stroke="#3B82F6" strokeWidth="4" className="animate-rain-fall" style={{ animationDelay: '0.2s' }} />
        <line x1="630" y1="220" x2="625" y2="280" stroke="#3B82F6" strokeWidth="4" className="animate-rain-fall" style={{ animationDelay: '0.4s' }} />
        <line x1="590" y1="225" x2="585" y2="285" stroke="#3B82F6" strokeWidth="4" className="animate-rain-fall" style={{ animationDelay: '0.6s' }} />
        <line x1="620" y1="218" x2="615" y2="278" stroke="#3B82F6" strokeWidth="4" className="animate-rain-fall" style={{ animationDelay: '0.3s' }} />
      </g>

      {/* Collection arrow */}
      <g>
        <path d="M 600 300 Q 580 370, 560 450" stroke="#2563EB" strokeWidth="3" fill="none" markerEnd="url(#arrowblue3)" strokeDasharray="5,5" />
      </g>

      {/* Arrow markers */}
      <defs>
        <marker id="arrowblue" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
          <path d="M0,0 L0,6 L9,3 z" fill="#06B6D4" />
        </marker>
        <marker id="arrowblue2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
          <path d="M0,0 L0,6 L9,3 z" fill="#3B82F6" />
        </marker>
        <marker id="arrowblue3" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
          <path d="M0,0 L0,6 L9,3 z" fill="#2563EB" />
        </marker>
      </defs>

      {/* Labels */}
      <g className="font-bold">
        {/* Evaporation label */}
        <text x="150" y="410" fill="#0369A1" fontSize="18" fontWeight="bold">
          Evaporation
        </text>
        
        {/* Condensation label */}
        <text x="200" y="270" fill="#1E40AF" fontSize="18" fontWeight="bold">
          Condensation
        </text>
        
        {/* Precipitation label */}
        <text x="520" y="250" fill="#1E3A8A" fontSize="18" fontWeight="bold">
          Precipitation
        </text>
        
        {/* Collection label */}
        <text x="480" y="420" fill="#1E40AF" fontSize="18" fontWeight="bold">
          Collection
        </text>

        {/* Element labels */}
        <text x="100" y="120" fill="#F59E0B" fontSize="16" fontWeight="bold">
          Sun
        </text>
        
        <text x="280" y="120" fill="#6B7280" fontSize="16" fontWeight="bold">
          Clouds
        </text>
        
        <text x="150" y="540" fill="#1E40AF" fontSize="16" fontWeight="bold">
          Sea/Lake
        </text>
        
        <text x="420" y="510" fill="#2563EB" fontSize="16" fontWeight="bold">
          River
        </text>
        
        <text x="640" y="240" fill="#4B5563" fontSize="16" fontWeight="bold">
          Mountains
        </text>
      </g>
    </svg>
  );
}
