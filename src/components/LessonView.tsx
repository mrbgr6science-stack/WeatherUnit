import { ArrowLeft, BookOpen, Lightbulb } from 'lucide-react';
import { Lesson } from '../types/course';
import { useState } from 'react';
import SortMatchActivity from './activities/SortMatchActivity';
import TextInputActivity from './activities/TextInputActivity';
import ScenarioActivity from './activities/ScenarioActivity';
import DiagramActivity from './activities/DiagramActivity';
import QuizComponent from './QuizComponent';
import { SunGraphic, CloudGraphic, RainGraphic, HumidityGraphic, WeatherPatternGraphic } from './WeatherGraphics';

interface LessonViewProps {
  lesson: Lesson;
  onBack: () => void;
  onComplete: (score: number) => void;
}

export default function LessonView({ lesson, onBack, onComplete }: LessonViewProps) {
  const [currentSection, setCurrentSection] = useState<'content' | 'activities' | 'quiz'>('content');
  const [currentActivityIndex, setCurrentActivityIndex] = useState(0);

  const renderGraphic = () => {
    if (lesson.id === 1) {
      return <WeatherPatternGraphic />;
    } else if (lesson.id === 2) {
      return <HumidityGraphic />;
    } else {
      return <RainGraphic />;
    }
  };

  const renderActivity = () => {
    const activity = lesson.activities[currentActivityIndex];
    if (!activity) return null;

    switch (activity.type) {
      case 'sort-match':
        return <SortMatchActivity activity={activity} />;
      case 'text-input':
        return <TextInputActivity activity={activity} />;
      case 'scenario':
        return <ScenarioActivity activity={activity} />;
      case 'diagram':
        return <DiagramActivity activity={activity} />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 font-semibold"
      >
        <ArrowLeft size={20} />
        Back to Lessons
      </button>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white rounded-xl shadow-lg p-8 animate-fade-in-up">
          <h2 className="text-3xl font-bold gradient-text mb-2">{lesson.title}</h2>
          <p className="text-gray-600 mb-6">{lesson.subtitle}</p>

        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setCurrentSection('content')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              currentSection === 'content'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <BookOpen size={18} className="inline mr-2" />
            Content
          </button>
          <button
            onClick={() => setCurrentSection('activities')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              currentSection === 'activities'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Lightbulb size={18} className="inline mr-2" />
            Activities
          </button>
          <button
            onClick={() => setCurrentSection('quiz')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              currentSection === 'quiz'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Quiz
          </button>
        </div>

          {currentSection === 'content' && (
            <div>
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">Key Vocabulary</h3>
                <div className="flex flex-wrap gap-2">
                  {lesson.vocabulary.map((word, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full font-semibold animate-fade-in-up"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      {word}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Lesson Content</h3>
                <div className="space-y-4">
                  {lesson.content.map((paragraph, index) => (
                    <p key={index} className="text-gray-700 leading-relaxed animate-fade-in-up" style={{ animationDelay: `${(index + 1) * 0.1}s` }}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentSection === 'activities' && (
            <div>
              <div className="mb-4">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Activity {currentActivityIndex + 1} of {lesson.activities.length}
                </h3>
              </div>

              {renderActivity()}

              <div className="flex gap-4 mt-6">
                {currentActivityIndex > 0 && (
                  <button
                    onClick={() => setCurrentActivityIndex(currentActivityIndex - 1)}
                    className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 font-semibold"
                  >
                    Previous Activity
                  </button>
                )}
                {currentActivityIndex < lesson.activities.length - 1 && (
                  <button
                    onClick={() => setCurrentActivityIndex(currentActivityIndex + 1)}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
                  >
                    Next Activity
                  </button>
                )}
              </div>
            </div>
          )}

          {currentSection === 'quiz' && (
            <QuizComponent
              questions={lesson.quiz}
              lessonNumber={lesson.id}
              onComplete={onComplete}
            />
          )}
        </div>

        <div className="h-80 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl shadow-lg p-6 flex items-center justify-center sticky top-6">
          {renderGraphic()}
        </div>
      </div>
    </div>
  );
}
