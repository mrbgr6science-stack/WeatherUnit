import { useState } from 'react';
import { ArrowLeft, Award } from 'lucide-react';

interface FinalAssessmentProps {
  onBack: () => void;
  studentName: string;
}

const finalQuestions = [
  {
    id: 'f1',
    question: 'Define weather in your own words.',
    type: 'text'
  },
  {
    id: 'f2',
    question: 'Define climate in your own words.',
    type: 'text'
  },
  {
    id: 'f3',
    question: 'What are TWO differences between weather and climate?',
    type: 'text'
  },
  {
    id: 'f4',
    question: 'Define humidity.',
    type: 'text'
  },
  {
    id: 'f5',
    question: 'Explain ONE way humidity affects weather patterns.',
    type: 'text'
  }
];

export default function FinalAssessment({ onBack, studentName }: FinalAssessmentProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (Object.keys(answers).length === finalQuestions.length) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mb-4">
              <Award size={48} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Congratulations, {studentName}!
            </h2>
            <p className="text-gray-600 text-lg">
              You have completed the Weather, Climate & Humidity Mini-Course
            </p>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-6 mb-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Your Answers:</h3>
            <div className="space-y-4">
              {finalQuestions.map((q, index) => (
                <div key={q.id} className="bg-white rounded-lg p-4">
                  <p className="font-semibold text-gray-800 mb-2">
                    {index + 1}. {q.question}
                  </p>
                  <p className="text-gray-700 italic">
                    {answers[q.id]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={onBack}
            className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
          >
            Return to Course Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 font-semibold"
      >
        <ArrowLeft size={20} />
        Back to Course
      </button>

      <div className="bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">End-of-Unit Assessment</h2>
        <p className="text-gray-600 mb-6">
          Answer the following questions to demonstrate your understanding of the course material.
        </p>

        <div className="space-y-6 mb-8">
          {finalQuestions.map((question, index) => (
            <div key={question.id} className="border-2 border-gray-200 rounded-lg p-6">
              <p className="font-semibold text-gray-800 mb-3">
                {index + 1}. {question.question}
              </p>
              <textarea
                value={answers[question.id] || ''}
                onChange={(e) => setAnswers({ ...answers, [question.id]: e.target.value })}
                className="w-full p-4 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none min-h-[100px] resize-none"
                placeholder="Type your answer here..."
              />
            </div>
          ))}
        </div>

        <button
          onClick={handleSubmit}
          disabled={Object.keys(answers).length < finalQuestions.length}
          className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Submit Assessment
        </button>
      </div>
    </div>
  );
}
