import { useState } from 'react';
import { Activity } from '../../types/course';
import { CheckCircle2 } from 'lucide-react';

interface TextInputActivityProps {
  activity: Activity;
}

export default function TextInputActivity({ activity }: TextInputActivityProps) {
  const [text, setText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (text.trim().length > 0) {
      setSubmitted(true);
    }
  };

  return (
    <div>
      <h4 className="text-lg font-bold text-gray-800 mb-2">{activity.title}</h4>
      <p className="text-gray-600 mb-6">{activity.description}</p>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={submitted}
        className="w-full p-4 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none min-h-[120px] resize-none disabled:bg-gray-50"
        placeholder="Type your answer here..."
      />

      {!submitted ? (
        <button
          onClick={handleSubmit}
          disabled={text.trim().length === 0}
          className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Submit Answer
        </button>
      ) : (
        <div className="mt-4 flex items-center gap-2 text-green-600 font-semibold">
          <CheckCircle2 size={24} />
          <span>Great work! Your response has been recorded.</span>
        </div>
      )}
    </div>
  );
}
