import { useState } from 'react';
import { Question } from '../types/course';
import { CheckCircle2, XCircle } from 'lucide-react';

interface QuizComponentProps {
  questions: Question[];
  lessonNumber: number;
  onComplete: (score: number) => void;
}

export default function QuizComponent({ questions, lessonNumber, onComplete }: QuizComponentProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (questionId: string, answerIndex: number) => {
    setAnswers({
      ...answers,
      [questionId]: answerIndex
    });
  };

  const submitQuiz = () => {
    setShowResults(true);
    const correct = questions.filter(q => answers[q.id] === q.correctAnswer).length;
    const score = Math.round((correct / questions.length) * 100);
    onComplete(score);
  };

  const isCorrect = (question: Question) => {
    return answers[question.id] === question.correctAnswer;
  };

  if (showResults) {
    const correct = questions.filter(q => isCorrect(q)).length;
    const score = Math.round((correct / questions.length) * 100);

    return (
      <div>
        <h3 className="text-2xl font-bold text-gray-800 mb-6">Quiz Results</h3>

        <div className="mb-8 p-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg">
          <div className="text-center">
            <div className={`text-5xl font-bold mb-2 ${
              score >= 70 ? 'text-green-600' : 'text-orange-600'
            }`}>
              {score}%
            </div>
            <p className="text-gray-700 font-semibold">
              {correct} out of {questions.length} correct
            </p>
            <p className="text-gray-600 mt-2">
              {score >= 70 ? 'Great job! You passed!' : 'Keep studying and try again!'}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {questions.map((question, index) => (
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
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Your answer:</span>{' '}
                    {question.options?.[answers[question.id]]}
                  </p>
                  {!isCorrect(question) && (
                    <p className="text-sm text-gray-700 mt-1">
                      <span className="font-semibold">Correct answer:</span>{' '}
                      {question.options?.[question.correctAnswer as number]}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const allAnswered = questions.every(q => answers[q.id] !== undefined);

  return (
    <div>
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-xl font-bold text-gray-800">
            Question {currentQuestion + 1} of {questions.length}
          </h3>
          <span className="text-sm text-gray-600">
            {Object.keys(answers).length} answered
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="mb-8">
        <p className="text-lg font-semibold text-gray-800 mb-4">
          {question.question}
        </p>

        <div className="space-y-3">
          {question.options?.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(question.id, index)}
              className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                answers[question.id] === index
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-300 bg-white hover:border-blue-300'
              }`}
            >
              <span className="font-medium">{option}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
          disabled={currentQuestion === 0}
          className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>

        {currentQuestion < questions.length - 1 ? (
          <button
            onClick={() => setCurrentQuestion(currentQuestion + 1)}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
          >
            Next
          </button>
        ) : (
          <button
            onClick={submitQuiz}
            disabled={!allAnswered}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Submit Quiz
          </button>
        )}
      </div>
    </div>
  );
}
