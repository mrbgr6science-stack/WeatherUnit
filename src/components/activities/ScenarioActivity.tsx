import { useState } from 'react';
import { Activity } from '../../types/course';
import { CheckCircle2, XCircle } from 'lucide-react';

interface ScenarioActivityProps {
  activity: Activity;
}

interface Scenario {
  id: number;
  text: string;
  answer: string;
}

export default function ScenarioActivity({ activity }: ScenarioActivityProps) {
  const scenarios = (activity.data as { scenarios: Scenario[] }).scenarios;
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showFeedback, setShowFeedback] = useState(false);

  const handleAnswer = (id: number, answer: string) => {
    setAnswers({
      ...answers,
      [id]: answer
    });
    setShowFeedback(false);
  };

  const checkAnswers = () => {
    setShowFeedback(true);
  };

  const isCorrect = (scenario: Scenario) => {
    return answers[scenario.id] === scenario.answer;
  };

  const allAnswered = scenarios.every(s => answers[s.id]);

  return (
    <div>
      <h4 className="text-lg font-bold text-gray-800 mb-2">{activity.title}</h4>
      <p className="text-gray-600 mb-6">{activity.description}</p>

      <div className="space-y-4 mb-6">
        {scenarios.map((scenario) => (
          <div
            key={scenario.id}
            className={`p-4 border-2 rounded-lg ${
              showFeedback
                ? isCorrect(scenario)
                  ? 'border-green-300 bg-green-50'
                  : 'border-red-300 bg-red-50'
                : 'border-gray-300 bg-white'
            }`}
          >
            <p className="text-gray-800 mb-3 font-medium">{scenario.text}</p>
            <div className="flex gap-3">
              <button
                onClick={() => handleAnswer(scenario.id, 'high')}
                className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-all ${
                  answers[scenario.id] === 'high'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                High Humidity
              </button>
              <button
                onClick={() => handleAnswer(scenario.id, 'low')}
                className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-all ${
                  answers[scenario.id] === 'low'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Low Humidity
              </button>
            </div>
            {showFeedback && (
              <div className={`mt-3 flex items-center gap-2 ${
                isCorrect(scenario) ? 'text-green-700' : 'text-red-700'
              }`}>
                {isCorrect(scenario) ? (
                  <>
                    <CheckCircle2 size={20} />
                    <span className="font-semibold">Correct!</span>
                  </>
                ) : (
                  <>
                    <XCircle size={20} />
                    <span className="font-semibold">The correct answer is: {scenario.answer === 'high' ? 'High' : 'Low'} Humidity</span>
                  </>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {allAnswered && !showFeedback && (
        <button
          onClick={checkAnswers}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
        >
          Check Answers
        </button>
      )}
    </div>
  );
}
