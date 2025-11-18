import { useState } from 'react';
import { ArrowLeft, Award, CheckCircle2, XCircle } from 'lucide-react';

interface TestQuestion {
  id: string;
  question: string;
  type: 'multiple-choice' | 'true-false' | 'short-answer';
  options?: string[];
  correctAnswer: number | string;
  lesson: number;
}

const testQuestions: TestQuestion[] = [
  {
    id: 'q1',
    question: 'What is the main difference between weather and climate?',
    type: 'multiple-choice',
    options: [
      'Weather is cold, climate is hot',
      'Weather is day-to-day, climate is long-term average',
      'Weather is only rain, climate is only temperature',
      'There is no difference'
    ],
    correctAnswer: 1,
    lesson: 1
  },
  {
    id: 'q2',
    question: 'Which of the following is an example of climate?',
    type: 'multiple-choice',
    options: [
      'It rained yesterday',
      'Today is sunny',
      'The region has a tropical climate',
      'The wind is strong this morning'
    ],
    correctAnswer: 2,
    lesson: 1
  },
  {
    id: 'q3',
    question: 'Climate patterns are based on weather observations over at least 30 years.',
    type: 'true-false',
    options: ['True', 'False'],
    correctAnswer: 0,
    lesson: 1
  },
  {
    id: 'q4',
    question: 'Humidity is the amount of _____ in the air.',
    type: 'short-answer',
    correctAnswer: 'water vapor',
    lesson: 2
  },
  {
    id: 'q5',
    question: 'When humidity is high, the air feels...',
    type: 'multiple-choice',
    options: [
      'Dry and crisp',
      'Damp and sticky',
      'Cold and freezing',
      'Hot and clear'
    ],
    correctAnswer: 1,
    lesson: 2
  },
  {
    id: 'q6',
    question: 'Evaporation is the process where water changes from liquid to gas.',
    type: 'true-false',
    options: ['True', 'False'],
    correctAnswer: 0,
    lesson: 2
  },
  {
    id: 'q7',
    question: 'High humidity can lead to which of the following?',
    type: 'multiple-choice',
    options: [
      'Clear skies and sunshine',
      'Cloud formation and rainfall',
      'Stronger winds',
      'Colder temperatures'
    ],
    correctAnswer: 1,
    lesson: 3
  },
  {
    id: 'q8',
    question: 'Why does humid air feel warmer than dry air at the same temperature?',
    type: 'multiple-choice',
    options: [
      'Humid air blocks the sun',
      'Humid air holds heat',
      'Humid air is thicker',
      'Humidity has no effect on temperature'
    ],
    correctAnswer: 1,
    lesson: 3
  },
  {
    id: 'q9',
    question: 'Thunderstorms are more likely to occur when humidity is low.',
    type: 'true-false',
    options: ['True', 'False'],
    correctAnswer: 1,
    lesson: 3
  },
  {
    id: 'q10',
    question: 'Condensation is the process where water vapor turns into liquid water.',
    type: 'true-false',
    options: ['True', 'False'],
    correctAnswer: 0,
    lesson: 3
  }
];

interface FinalTestProps {
  onBack: () => void;
  studentName: string;
}

export default function FinalTest({ onBack, studentName }: FinalTestProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | number>>({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswer = (answer: string | number) => {
    setAnswers({
      ...answers,
      [testQuestions[currentQuestion].id]: answer
    });
  };

  const submitTest = () => {
    let correctCount = 0;
    testQuestions.forEach(question => {
      const userAnswer = answers[question.id];
      if (question.type === 'short-answer') {
        if (String(userAnswer).toLowerCase().trim() === String(question.correctAnswer).toLowerCase().trim()) {
          correctCount++;
        }
      } else {
        if (userAnswer === question.correctAnswer) {
          correctCount++;
        }
      }
    });
    const finalScore = Math.round((correctCount / testQuestions.length) * 100);
    setScore(finalScore);
    setShowResults(true);
  };

  const isCorrect = (question: TestQuestion) => {
    const userAnswer = answers[question.id];
    if (question.type === 'short-answer') {
      return String(userAnswer).toLowerCase().trim() === String(question.correctAnswer).toLowerCase().trim();
    }
    return userAnswer === question.correctAnswer;
  };

  const allAnswered = testQuestions.every(q => answers[q.id] !== undefined);

  if (showResults) {
    const correctCount = testQuestions.filter(q => isCorrect(q)).length;
    const passed = score >= 70;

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
          <div className="text-center mb-8">
            <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full mb-4 ${
              passed
                ? 'bg-gradient-to-r from-green-400 to-emerald-500'
                : 'bg-gradient-to-r from-orange-400 to-yellow-500'
            } animate-bounce-in`}>
              <Award size={56} className="text-white" />
            </div>
            <h2 className="text-4xl font-bold gradient-text mb-2">
              {passed ? 'Excellent!' : 'Great Effort!'}
            </h2>
            <p className="text-gray-600 text-lg mb-4">
              {studentName}, you completed the final test!
            </p>
            <div className={`text-6xl font-bold mb-2 ${passed ? 'text-green-600' : 'text-orange-600'}`}>
              {score}%
            </div>
            <p className="text-gray-700 font-semibold">
              {correctCount} out of {testQuestions.length} questions correct
            </p>
            {passed && (
              <p className="text-green-600 font-semibold mt-4">
                Congratulations! You have mastered the Weather & Climate course!
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
              <p className="text-gray-600 text-sm">Lesson 1</p>
              <p className="text-2xl font-bold text-blue-600">
                {testQuestions
                  .filter(q => q.lesson === 1 && isCorrect(q)).length} / {testQuestions.filter(q => q.lesson === 1).length}
              </p>
            </div>
            <div className="bg-cyan-50 rounded-lg p-4 border-2 border-cyan-200">
              <p className="text-gray-600 text-sm">Lesson 2</p>
              <p className="text-2xl font-bold text-cyan-600">
                {testQuestions
                  .filter(q => q.lesson === 2 && isCorrect(q)).length} / {testQuestions.filter(q => q.lesson === 2).length}
              </p>
            </div>
            <div className="bg-teal-50 rounded-lg p-4 border-2 border-teal-200">
              <p className="text-gray-600 text-sm">Lesson 3</p>
              <p className="text-2xl font-bold text-teal-600">
                {testQuestions
                  .filter(q => q.lesson === 3 && isCorrect(q)).length} / {testQuestions.filter(q => q.lesson === 3).length}
              </p>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-gray-800 mb-4">Review Your Answers:</h3>
          <div className="space-y-3 mb-8">
            {testQuestions.map((question, index) => (
              <div
                key={question.id}
                className={`p-4 border-2 rounded-lg ${
                  isCorrect(question)
                    ? 'border-green-300 bg-green-50'
                    : 'border-red-300 bg-red-50'
                }`}
              >
                <div className="flex items-start gap-3 mb-2">
                  {isCorrect(question) ? (
                    <CheckCircle2 className="text-green-600 flex-shrink-0 mt-1" size={24} />
                  ) : (
                    <XCircle className="text-red-600 flex-shrink-0 mt-1" size={24} />
                  )}
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800 mb-2">
                      {index + 1}. {question.question}
                    </p>
                    <p className="text-sm text-gray-700 mb-1">
                      <span className="font-semibold">Your answer:</span>{' '}
                      {question.type === 'multiple-choice' || question.type === 'true-false'
                        ? question.options?.[answers[question.id] as number]
                        : answers[question.id]}
                    </p>
                    {!isCorrect(question) && (
                      <p className="text-sm text-gray-700">
                        <span className="font-semibold">Correct answer:</span>{' '}
                        {question.type === 'multiple-choice' || question.type === 'true-false'
                          ? question.options?.[question.correctAnswer as number]
                          : question.correctAnswer}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={onBack}
            className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
          >
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  const question = testQuestions[currentQuestion];
  const progressPercent = ((currentQuestion + 1) / testQuestions.length) * 100;

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 font-semibold"
      >
        <ArrowLeft size={20} />
        Back
      </button>

      <div className="bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold gradient-text mb-2">Final Test</h2>
        <p className="text-gray-600 mb-6">
          Test your knowledge on all three lessons. Answer all questions to submit your test.
        </p>

        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-bold text-gray-800">
              Question {currentQuestion + 1} of {testQuestions.length}
            </h3>
            <span className="text-sm text-gray-600">
              {Object.keys(answers).length} answered
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-blue-500 to-cyan-400 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="mb-8 p-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <p className="text-lg font-semibold text-gray-800 mb-6">
            {question.question}
          </p>

          {question.type === 'multiple-choice' ? (
            <div className="space-y-3">
              {question.options?.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all font-medium ${
                    answers[question.id] === index
                      ? 'border-blue-600 bg-white shadow-lg'
                      : 'border-gray-300 bg-white hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      answers[question.id] === index
                        ? 'border-blue-600 bg-blue-600'
                        : 'border-gray-300'
                    }`}>
                      {answers[question.id] === index && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                    {option}
                  </div>
                </button>
              ))}
            </div>
          ) : question.type === 'true-false' ? (
            <div className="flex gap-4">
              {question.options?.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  className={`flex-1 p-4 rounded-lg border-2 font-bold text-lg transition-all ${
                    answers[question.id] === index
                      ? 'border-blue-600 bg-blue-50 text-blue-700'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-blue-300'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          ) : (
            <input
              type="text"
              placeholder="Type your answer here..."
              value={(answers[question.id] as string) || ''}
              onChange={(e) => handleAnswer(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-lg"
            />
          )}
        </div>

        <div className="flex justify-between gap-4">
          <button
            onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
            disabled={currentQuestion === 0}
            className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Previous
          </button>

          {currentQuestion < testQuestions.length - 1 ? (
            <button
              onClick={() => setCurrentQuestion(currentQuestion + 1)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-all"
            >
              Next
            </button>
          ) : (
            <button
              onClick={submitTest}
              disabled={!allAnswered}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Submit Test
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
