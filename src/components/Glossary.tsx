import { ArrowLeft, Search, BookMarked } from 'lucide-react';
import { useState, useMemo } from 'react';

interface GlossaryTerm {
  term: string;
  definition: string;
  lesson: number;
  example: string;
}

const glossaryTerms: GlossaryTerm[] = [
  {
    term: 'Weather',
    definition: 'The day-to-day condition of the atmosphere including temperature, precipitation, and wind.',
    lesson: 1,
    example: 'The sunny morning and afternoon rain we experienced yesterday are examples of weather.'
  },
  {
    term: 'Climate',
    definition: 'The average weather of a place over a long period of time, usually 30 years or more.',
    lesson: 1,
    example: 'The tropical climate of Southeast Asia means it is hot and humid year-round.'
  },
  {
    term: 'Temperature',
    definition: 'A measure of how hot or cold the air is, usually measured in degrees Celsius or Fahrenheit.',
    lesson: 1,
    example: 'The temperature today was 25°C, which is quite comfortable.'
  },
  {
    term: 'Precipitation',
    definition: 'Water that falls from clouds to the ground, including rain, snow, sleet, and hail.',
    lesson: 1,
    example: 'Heavy precipitation during the rainy season fills rivers and lakes.'
  },
  {
    term: 'Atmosphere',
    definition: 'The layer of air and gases surrounding the Earth.',
    lesson: 1,
    example: 'Our atmosphere contains oxygen, which we need to breathe.'
  },
  {
    term: 'Humidity',
    definition: 'The amount of water vapour present in the air.',
    lesson: 2,
    example: 'High humidity on a summer day makes the air feel sticky and uncomfortable.'
  },
  {
    term: 'Water Vapour',
    definition: 'Water in its gaseous state, invisible to the human eye.',
    lesson: 2,
    example: 'Water vapour rises from puddles and oceans, contributing to humidity.'
  },
  {
    term: 'Evaporation',
    definition: 'The process where water changes from liquid to gas due to heat.',
    lesson: 2,
    example: 'Evaporation from the sun causes puddles to disappear after it rains.'
  },
  {
    term: 'Relative Humidity',
    definition: 'The percentage of moisture in the air compared to the maximum amount it can hold at that temperature.',
    lesson: 2,
    example: 'A relative humidity of 60% means the air is holding 60% of the water vapour it can contain.'
  },
  {
    term: 'Cloud Formation',
    definition: 'The process where water vapour condenses to form visible clouds.',
    lesson: 3,
    example: 'High humidity and cooling temperatures lead to cloud formation.'
  },
  {
    term: 'Condensation',
    definition: 'The process where water vapour cools and turns into liquid water droplets.',
    lesson: 3,
    example: 'Condensation on your mirror after a hot shower creates water droplets.'
  },
  {
    term: 'Rainfall',
    definition: 'Precipitation in the form of water droplets falling from clouds.',
    lesson: 3,
    example: 'Heavy rainfall can occur when humidity levels are very high.'
  },
  {
    term: 'Heat Index',
    definition: 'How hot the air feels when humidity is taken into account, often higher than the actual temperature.',
    lesson: 3,
    example: 'On a humid day, the heat index might be 35°C even though the actual temperature is only 28°C.'
  },
  {
    term: 'Thunderstorm',
    definition: 'A severe weather event with thunder, lightning, rain, and sometimes hail.',
    lesson: 3,
    example: 'High humidity increases the chance of thunderstorms in the afternoon.'
  }
];

interface GlossaryProps {
  onBack: () => void;
}

export default function Glossary({ onBack }: GlossaryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLesson, setSelectedLesson] = useState<number | null>(null);
  const [expandedTerm, setExpandedTerm] = useState<string | null>(null);

  const filteredTerms = useMemo(() => {
    return glossaryTerms.filter(item => {
      const matchesSearch = item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.definition.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLesson = selectedLesson === null || item.lesson === selectedLesson;
      return matchesSearch && matchesLesson;
    });
  }, [searchTerm, selectedLesson]);

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 font-semibold"
      >
        <ArrowLeft size={20} />
        Back
      </button>

      <div className="bg-white rounded-xl shadow-lg p-8 animate-fade-in-up">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-blue-100 rounded-lg">
            <BookMarked size={32} className="text-blue-600" />
          </div>
          <h2 className="text-3xl font-bold gradient-text">Course Glossary</h2>
        </div>

        <p className="text-gray-600 mb-6">
          Explore all the important terms from the Weather, Climate & Humidity course
        </p>

        <div className="mb-6 space-y-4">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search terms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedLesson(null)}
              className={`px-4 py-2 rounded-full font-semibold transition-all ${
                selectedLesson === null
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Lessons
            </button>
            {[1, 2, 3].map(lesson => (
              <button
                key={lesson}
                onClick={() => setSelectedLesson(lesson)}
                className={`px-4 py-2 rounded-full font-semibold transition-all ${
                  selectedLesson === lesson
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Lesson {lesson}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filteredTerms.length > 0 ? (
            filteredTerms.map((item, index) => (
              <div
                key={item.term}
                className="border-2 border-gray-200 rounded-lg overflow-hidden hover:border-blue-300 transition-all animate-fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <button
                  onClick={() => setExpandedTerm(expandedTerm === item.term ? null : item.term)}
                  className="w-full p-4 flex items-center justify-between hover:bg-blue-50 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1 text-left">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-bold">
                      L{item.lesson}
                    </span>
                    <span className="font-bold text-lg text-gray-800">{item.term}</span>
                  </div>
                  <div className={`transform transition-transform ${expandedTerm === item.term ? 'rotate-180' : ''}`}>
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </div>
                </button>

                {expandedTerm === item.term && (
                  <div className="border-t-2 border-gray-200 bg-gradient-to-r from-blue-50 to-cyan-50 p-4 animate-fade-in-up">
                    <p className="text-gray-700 mb-3 leading-relaxed">
                      <span className="font-semibold text-gray-800">Definition:</span> {item.definition}
                    </p>
                    <p className="text-gray-600 italic">
                      <span className="font-semibold text-gray-800">Example:</span> {item.example}
                    </p>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No terms found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
