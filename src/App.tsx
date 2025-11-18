import { useState, useEffect } from 'react';
import Header from './components/Header';
import LessonCard from './components/LessonCard';
import LessonView from './components/LessonView';
import FinalAssessment from './components/FinalAssessment';
import Glossary from './components/Glossary';
import FinalTest from './components/FinalTest';
import { lessons } from './data/lessons';
import { supabase } from './lib/supabase';
import { StudentProgress } from './types/course';
import { BookOpen } from 'lucide-react';

function App() {
  const [view, setView] = useState<'home' | 'lesson' | 'assessment' | 'glossary' | 'final-test'>('home');
  const [currentLessonId, setCurrentLessonId] = useState<number | null>(null);
  const [studentName, setStudentName] = useState('');
  const [nameSubmitted, setNameSubmitted] = useState(false);
  const [progress, setProgress] = useState<StudentProgress>({
    student_name: '',
    current_lesson: 1,
    completed_lessons: [],
    lesson_scores: {}
  });

  useEffect(() => {
    if (nameSubmitted && studentName) {
      loadProgress();
    }
  }, [nameSubmitted, studentName]);

  const loadProgress = async () => {
    const { data } = await supabase
      .from('student_progress')
      .select('*')
      .eq('student_name', studentName)
      .maybeSingle();

    if (data) {
      setProgress({
        student_name: data.student_name,
        current_lesson: data.current_lesson,
        completed_lessons: data.completed_lessons || [],
        lesson_scores: data.lesson_scores || {}
      });
    } else {
      const newProgress = {
        student_name: studentName,
        current_lesson: 1,
        completed_lessons: [],
        lesson_scores: {}
      };
      await supabase.from('student_progress').insert(newProgress);
      setProgress(newProgress);
    }
  };

  const handleLessonComplete = async (lessonNumber: number, score: number) => {
    const updatedCompletedLessons = progress.completed_lessons.includes(lessonNumber)
      ? progress.completed_lessons
      : [...progress.completed_lessons, lessonNumber];

    const updatedScores = {
      ...progress.lesson_scores,
      [lessonNumber]: score
    };

    const updatedProgress = {
      ...progress,
      completed_lessons: updatedCompletedLessons,
      lesson_scores: updatedScores,
      current_lesson: Math.min(lessonNumber + 1, 4),
      updated_at: new Date().toISOString()
    };

    await supabase
      .from('student_progress')
      .update({
        completed_lessons: updatedCompletedLessons,
        lesson_scores: updatedScores,
        current_lesson: updatedProgress.current_lesson,
        updated_at: updatedProgress.updated_at
      })
      .eq('student_name', studentName);

    await supabase.from('quiz_results').insert({
      student_name: studentName,
      lesson_number: lessonNumber,
      score: score,
      total_questions: lessons[lessonNumber - 1].quiz.length,
      answers: {}
    });

    setProgress(updatedProgress);
    setView('home');
  };

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (studentName.trim()) {
      setNameSubmitted(true);
    }
  };

  if (!nameSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-cyan-50 to-blue-100">
        <Header onGlossaryClick={() => {}} onTestClick={() => {}} />
        <div className="max-w-md mx-auto px-4 py-20">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <BookOpen size={32} className="text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome, Student!</h2>
              <p className="text-gray-600">
                Enter your name to begin the Weather & Climate mini-course
              </p>
            </div>
            <form onSubmit={handleNameSubmit}>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none mb-4"
              />
              <button
                type="submit"
                disabled={!studentName.trim()}
                className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Start Course
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'lesson' && currentLessonId) {
    const lesson = lessons.find(l => l.id === currentLessonId);
    if (lesson) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 via-cyan-50 to-blue-100">
          <Header onGlossaryClick={() => setView('glossary')} onTestClick={() => setView('final-test')} />
          <div className="max-w-6xl mx-auto px-4 py-8">
            <LessonView
              lesson={lesson}
              onBack={() => setView('home')}
              onComplete={(score) => handleLessonComplete(lesson.id, score)}
            />
          </div>
        </div>
      );
    }
  }

  if (view === 'glossary') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-cyan-50 to-blue-100">
        <Header onGlossaryClick={() => {}} onTestClick={() => setView('final-test')} />
        <div className="max-w-6xl mx-auto px-4 py-8">
          <Glossary onBack={() => setView('home')} />
        </div>
      </div>
    );
  }

  if (view === 'final-test') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-cyan-50 to-blue-100">
        <Header onGlossaryClick={() => setView('glossary')} onTestClick={() => {}} />
        <div className="max-w-6xl mx-auto px-4 py-8">
          <FinalTest onBack={() => setView('home')} studentName={studentName} />
        </div>
      </div>
    );
  }

  if (view === 'assessment') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-cyan-50 to-blue-100">
        <Header onGlossaryClick={() => setView('glossary')} onTestClick={() => setView('final-test')} />
        <div className="max-w-6xl mx-auto px-4 py-8">
          <FinalAssessment onBack={() => setView('home')} studentName={studentName} />
        </div>
      </div>
    );
  }

  const allLessonsCompleted = lessons.every(l => progress.completed_lessons.includes(l.id));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-cyan-50 to-blue-100">
      <Header onGlossaryClick={() => setView('glossary')} onTestClick={() => setView('final-test')} />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Welcome back, {studentName}!
          </h2>
          <p className="text-gray-600">
            Select a lesson below to continue your learning journey
          </p>
        </div>

        <div className="space-y-4 mb-8">
          {lessons.map((lesson) => (
            <LessonCard
              key={lesson.id}
              lessonNumber={lesson.id}
              title={lesson.title}
              subtitle={lesson.subtitle}
              isCompleted={progress.completed_lessons.includes(lesson.id)}
              isLocked={lesson.id > progress.current_lesson}
              score={progress.lesson_scores[lesson.id]}
              onClick={() => {
                setCurrentLessonId(lesson.id);
                setView('lesson');
              }}
            />
          ))}
        </div>

        {allLessonsCompleted && (
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl p-6">
            <h3 className="text-xl font-bold text-green-800 mb-2">
              Ready for the Final Assessment?
            </h3>
            <p className="text-green-700 mb-4">
              You have completed all lessons! Take the final assessment to earn your certificate.
            </p>
            <button
              onClick={() => setView('assessment')}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold"
            >
              Start Final Assessment
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
