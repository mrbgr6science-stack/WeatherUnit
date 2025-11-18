export function SunGraphic() {
  return (
    <img
      src="https://images.pexels.com/photos/3875150/pexels-photo-3875150.jpeg?auto=compress&cs=tinysrgb&w=400"
      alt="Sunny weather"
      className="w-full h-full object-cover rounded-lg"
    />
  );
}

export function CloudGraphic() {
  return (
    <img
      src="https://images.pexels.com/photos/2119316/pexels-photo-2119316.jpeg?auto=compress&cs=tinysrgb&w=400"
      alt="Cloudy sky"
      className="w-full h-full object-cover rounded-lg"
    />
  );
}

export function RainGraphic() {
  return (
    <img
      src="https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg?auto=compress&cs=tinysrgb&w=400"
      alt="Rainy weather"
      className="w-full h-full object-cover rounded-lg"
    />
  );
}

export function HumidityGraphic() {
  return (
    <img
      src="https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=400"
      alt="Humidity visualization"
      className="w-full h-full object-cover rounded-lg"
    />
  );
}

export function ThermometerGraphic() {
  return (
    <img
      src="https://images.pexels.com/photos/3874692/pexels-photo-3874692.jpeg?auto=compress&cs=tinysrgb&w=400"
      alt="Temperature"
      className="w-full h-full object-cover rounded-lg"
    />
  );
}

export function WeatherPatternGraphic() {
  return (
    <img
      src="https://images.pexels.com/photos/1162519/pexels-photo-1162519.jpeg?auto=compress&cs=tinysrgb&w=400"
      alt="Weather patterns"
      className="w-full h-full object-cover rounded-lg"
    />
  );
}

export function HighLowHumidityGraphic({ isHigh }: { isHigh: boolean }) {
  const src = isHigh
    ? "https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg?auto=compress&cs=tinysrgb&w=400"
    : "https://images.pexels.com/photos/3875150/pexels-photo-3875150.jpeg?auto=compress&cs=tinysrgb&w=400";

  return (
    <div className="relative w-full h-full rounded-lg overflow-hidden">
      <img
        src={src}
        alt={isHigh ? "High humidity" : "Low humidity"}
        className="w-full h-full object-cover"
      />
      <div className={`absolute inset-0 flex items-center justify-center text-white font-bold text-2xl backdrop-blur-sm ${
        isHigh ? 'bg-blue-500/40' : 'bg-yellow-400/40'
      }`}>
        {isHigh ? 'High Humidity' : 'Low Humidity'}
      </div>
    </div>
  );
}
