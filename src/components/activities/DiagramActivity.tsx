import { useState } from 'react';
import { Activity } from '../../types/course';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface DiagramActivityProps {
  activity: Activity;
}

export default function DiagramActivity({ activity }: DiagramActivityProps) {
  const steps = (activity.data as { steps: string[] }).steps;
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState(false);

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setCompleted(true);
    }
  };

  const reset = () => {
    setCurrentStep(0);
    setCompleted(false);
  };

  return (
    <div>
      <h4 className="text-lg font-bold text-gray-800 mb-2">{activity.title}</h4>
      <p className="text-gray-600 mb-6">{activity.description}</p>

      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-8">
        <div className="space-y-6">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center gap-4">
              <div
                className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all ${
                  index <= currentStep
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {index + 1}
              </div>
              <div
                className={`flex-1 p-4 rounded-lg transition-all ${
                  index <= currentStep
                    ? 'bg-white shadow-md'
                    : 'bg-gray-100'
                }`}
              >
                <p className={`font-semibold ${
                  index <= currentStep ? 'text-gray-800' : 'text-gray-500'
                }`}>
                  {step}
                </p>
              </div>
              {index < steps.length - 1 && (
                <ArrowRight
                  className={index < currentStep ? 'text-blue-600' : 'text-gray-300'}
                  size={24}
                />
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center gap-4">
          {!completed ? (
            <button
              onClick={nextStep}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
            >
              {currentStep < steps.length - 1 ? 'Next Step' : 'Complete Diagram'}
            </button>
          ) : (
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-green-600 font-semibold mb-4">
                <CheckCircle2 size={28} />
                <span className="text-lg">Diagram Complete!</span>
              </div>
              <button
                onClick={reset}
                className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 font-semibold"
              >
                Review Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
