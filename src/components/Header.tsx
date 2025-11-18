import { CloudRain, BookMarked } from 'lucide-react';

export default function Header({ onGlossaryClick, onTestClick }: { onGlossaryClick?: () => void; onTestClick?: () => void }) {
  return (
    <header className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="animate-float">
              <CloudRain size={40} />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Weather & Climate Explorer</h1>
              <p className="text-blue-50 text-sm">Grade 6 Mini-Course</p>
            </div>
          </div>
          <div className="flex gap-2">
            {onGlossaryClick && (
              <button
                onClick={onGlossaryClick}
                className="px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg font-semibold transition-all flex items-center gap-2 text-sm md:text-base"
              >
                <BookMarked size={20} />
                <span className="hidden sm:inline">Glossary</span>
              </button>
            )}
            {onTestClick && (
              <button
                onClick={onTestClick}
                className="px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg font-semibold transition-all flex items-center gap-2 text-sm md:text-base"
              >
                <span>📝</span>
                <span className="hidden sm:inline">Final Test</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
