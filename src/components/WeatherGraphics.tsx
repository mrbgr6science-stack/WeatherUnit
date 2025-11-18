export function SunGraphic() {
  return (
    <svg className="w-full h-full" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="40" fill="#FDB813" className="animate-pulse" />
      <g className="animate-spin-slow">
        <circle cx="100" cy="30" r="8" fill="#FDB813" opacity="0.7" />
        <circle cx="145" cy="45" r="8" fill="#FDB813" opacity="0.7" />
        <circle cx="170" cy="100" r="8" fill="#FDB813" opacity="0.7" />
        <circle cx="145" cy="155" r="8" fill="#FDB813" opacity="0.7" />
        <circle cx="100" cy="170" r="8" fill="#FDB813" opacity="0.7" />
        <circle cx="55" cy="155" r="8" fill="#FDB813" opacity="0.7" />
        <circle cx="30" cy="100" r="8" fill="#FDB813" opacity="0.7" />
        <circle cx="55" cy="45" r="8" fill="#FDB813" opacity="0.7" />
      </g>
    </svg>
  );
}

export function CloudGraphic() {
  return (
    <svg className="w-full h-full" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <g className="animate-cloud-drift">
        <ellipse cx="60" cy="80" rx="35" ry="25" fill="#E5E7EB" />
        <ellipse cx="100" cy="70" rx="40" ry="30" fill="#D1D5DB" />
        <ellipse cx="140" cy="85" rx="35" ry="25" fill="#E5E7EB" />
        <path d="M 65 105 Q 100 120 135 105" stroke="#9CA3AF" strokeWidth="2" fill="none" />
      </g>
    </svg>
  );
}

export function RainGraphic() {
  return (
    <svg className="w-full h-full" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <g className="animate-cloud-drift">
        <ellipse cx="60" cy="50" rx="30" ry="22" fill="#9CA3AF" />
        <ellipse cx="100" cy="45" rx="35" ry="25" fill="#6B7280" />
        <ellipse cx="140" cy="55" rx="30" ry="22" fill="#9CA3AF" />
      </g>
      <g>
        <line x1="60" y1="90" x2="55" y2="120" stroke="#3B82F6" strokeWidth="3" className="animate-rain-fall" style={{ animationDelay: '0s' }} />
        <line x1="90" y1="95" x2="85" y2="125" stroke="#3B82F6" strokeWidth="3" className="animate-rain-fall" style={{ animationDelay: '0.3s' }} />
        <line x1="120" y1="90" x2="115" y2="120" stroke="#3B82F6" strokeWidth="3" className="animate-rain-fall" style={{ animationDelay: '0.6s' }} />
        <line x1="150" y1="95" x2="145" y2="125" stroke="#3B82F6" strokeWidth="3" className="animate-rain-fall" style={{ animationDelay: '0.2s' }} />
      </g>
    </svg>
  );
}

export function HumidityGraphic() {
  return (
    <svg className="w-full h-full" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="50" width="120" height="100" rx="10" fill="none" stroke="#3B82F6" strokeWidth="3" />
      <g className="animate-float">
        <circle cx="70" cy="100" r="6" fill="#06B6D4" opacity="0.8" />
        <circle cx="100" cy="90" r="5" fill="#06B6D4" opacity="0.8" />
        <circle cx="130" cy="110" r="6" fill="#06B6D4" opacity="0.8" />
        <circle cx="85" cy="120" r="5" fill="#06B6D4" opacity="0.8" />
        <circle cx="115" cy="75" r="5" fill="#06B6D4" opacity="0.8" />
      </g>
      <text x="100" y="170" textAnchor="middle" className="text-lg font-bold fill-blue-600">
        Water Vapour
      </text>
    </svg>
  );
}

export function ThermometerGraphic() {
  return (
    <svg className="w-full h-full" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <rect x="80" y="30" width="40" height="110" rx="5" fill="none" stroke="#DC2626" strokeWidth="3" />
      <circle cx="100" cy="160" r="15" fill="none" stroke="#DC2626" strokeWidth="3" />
      <rect x="85" y="80" width="30" height="60" fill="#FCA5A5" rx="3" />
      <text x="100" y="155" textAnchor="middle" className="text-sm font-bold fill-red-600">
        °C
      </text>
    </svg>
  );
}

export function WeatherPatternGraphic() {
  return (
    <svg className="w-full h-full" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="weatherGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#FDB813', stopOpacity: 1 }} />
          <stop offset="50%" style={{ stopColor: '#9CA3AF', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#3B82F6', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="25" fill="#FDB813" />
      <ellipse cx="100" cy="100" rx="30" ry="22" fill="#9CA3AF" />
      <circle cx="150" cy="150" r="25" fill="#3B82F6" />
      <path d="M 75 65 L 125 125" stroke="url(#weatherGradient)" strokeWidth="3" />
      <text x="100" y="190" textAnchor="middle" className="text-sm font-bold fill-blue-600">
        Weather Cycle
      </text>
    </svg>
  );
}

export function HighLowHumidityGraphic({ isHigh }: { isHigh: boolean }) {
  return (
    <svg className="w-full h-full" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="40" width="120" height="120" rx="10" fill={isHigh ? '#DBEAFE' : '#FEF3C7'} stroke={isHigh ? '#3B82F6' : '#F59E0B'} strokeWidth="3" />
      {isHigh ? (
        <>
          <circle cx="70" cy="80" r="8" fill="#06B6D4" className="animate-float" style={{ animationDelay: '0s' }} />
          <circle cx="100" cy="70" r="8" fill="#06B6D4" className="animate-float" style={{ animationDelay: '0.2s' }} />
          <circle cx="130" cy="85" r="8" fill="#06B6D4" className="animate-float" style={{ animationDelay: '0.4s' }} />
          <circle cx="85" cy="110" r="8" fill="#06B6D4" className="animate-float" style={{ animationDelay: '0.6s' }} />
          <circle cx="115" cy="100" r="8" fill="#06B6D4" className="animate-float" style={{ animationDelay: '0.8s' }} />
          <circle cx="100" cy="130" r="8" fill="#06B6D4" className="animate-float" style={{ animationDelay: '1s' }} />
        </>
      ) : (
        <>
          <circle cx="100" cy="100" r="6" fill="#FCD34D" className="animate-spin-slow" />
        </>
      )}
      <text x="100" y="175" textAnchor="middle" className={`text-lg font-bold ${isHigh ? 'fill-blue-600' : 'fill-yellow-600'}`}>
        {isHigh ? 'High' : 'Low'} Humidity
      </text>
    </svg>
  );
}
