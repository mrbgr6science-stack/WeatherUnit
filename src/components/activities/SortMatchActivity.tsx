import { useState } from 'react';
import { Activity } from '../../types/course';
import { CheckCircle2, XCircle } from 'lucide-react';

interface SortMatchActivityProps {
  activity: Activity;
}

interface SortItem {
  id: number;
  text: string;
  category: string;
}

export default function SortMatchActivity({ activity }: SortMatchActivityProps) {
  const items = (activity.data as { items: SortItem[] }).items;
  const [sorted, setSorted] = useState<Record<string, number[]>>({
    weather: [],
    climate: []
  });
  const [available, setAvailable] = useState<number[]>(items.map(item => item.id));
  const [showFeedback, setShowFeedback] = useState(false);

  const handleDrop = (itemId: number, category: string) => {
    setAvailable(available.filter(id => id !== itemId));
    setSorted({
      ...sorted,
      [category]: [...sorted[category], itemId]
    });
    setShowFeedback(false);
  };

  const handleRemove = (itemId: number, category: string) => {
    setSorted({
      ...sorted,
      [category]: sorted[category].filter(id => id !== itemId)
    });
    setAvailable([...available, itemId]);
    setShowFeedback(false);
  };

  const checkAnswers = () => {
    setShowFeedback(true);
  };

  const isCorrect = (itemId: number, category: string) => {
    const item = items.find(i => i.id === itemId);
    return item?.category === category;
  };

  return (
    <div>
      <h4 className="text-lg font-bold text-gray-800 mb-2">{activity.title}</h4>
      <p className="text-gray-600 mb-6">{activity.description}</p>

      <div className="mb-6">
        <h5 className="font-semibold text-gray-700 mb-3">Available Items:</h5>
        <div className="flex flex-wrap gap-2">
          {available.map(id => {
            const item = items.find(i => i.id === id);
            return (
              <div key={id} className="flex gap-2">
                <button
                  onClick={() => handleDrop(id, 'weather')}
                  className="px-4 py-2 bg-blue-100 text-blue-800 rounded-lg hover:bg-blue-200 font-medium"
                >
                  {item?.text}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="border-2 border-blue-300 rounded-lg p-4 bg-blue-50">
          <h5 className="font-bold text-blue-800 mb-3 text-lg">Weather</h5>
          <div className="space-y-2 min-h-[100px]">
            {sorted.weather.map(id => {
              const item = items.find(i => i.id === id);
              const correct = isCorrect(id, 'weather');
              return (
                <div
                  key={id}
                  className={`flex items-center justify-between px-4 py-2 rounded-lg ${
                    showFeedback
                      ? correct
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                      : 'bg-white'
                  }`}
                >
                  <span className="font-medium">{item?.text}</span>
                  <div className="flex items-center gap-2">
                    {showFeedback && (
                      correct ? <CheckCircle2 size={20} className="text-green-600" /> : <XCircle size={20} className="text-red-600" />
                    )}
                    <button
                      onClick={() => handleRemove(id, 'weather')}
                      className="text-sm text-gray-600 hover:text-gray-800"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="border-2 border-green-300 rounded-lg p-4 bg-green-50">
          <h5 className="font-bold text-green-800 mb-3 text-lg">Climate</h5>
          <div className="space-y-2 min-h-[100px]">
            {sorted.climate.map(id => {
              const item = items.find(i => i.id === id);
              const correct = isCorrect(id, 'climate');
              return (
                <div
                  key={id}
                  className={`flex items-center justify-between px-4 py-2 rounded-lg ${
                    showFeedback
                      ? correct
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                      : 'bg-white'
                  }`}
                >
                  <span className="font-medium">{item?.text}</span>
                  <div className="flex items-center gap-2">
                    {showFeedback && (
                      correct ? <CheckCircle2 size={20} className="text-green-600" /> : <XCircle size={20} className="text-red-600" />
                    )}
                    <button
                      onClick={() => handleRemove(id, 'climate')}
                      className="text-sm text-gray-600 hover:text-gray-800"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {available.length === 0 && (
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
