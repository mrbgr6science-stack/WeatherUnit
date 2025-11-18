import { Cloud, Droplets, Wind, CheckCircle2, Lock } from 'lucide-react';

interface LessonCardProps {
  lessonNumber: number;
  title: string;
  subtitle: string;
  isCompleted: boolean;
  isLocked: boolean;
  score?: number;
  onClick: () => void;
}

const icons = [Cloud, Droplets, Wind];

export default function LessonCard({
  lessonNumber,
  title,
  subtitle,
  isCompleted,
  isLocked,
  score,
  onClick
}: LessonCardProps) {
  const Icon = icons[lessonNumber - 1] || Cloud;

  return (
    <button
      onClick={onClick}
      disabled={isLocked}
      className={`w-full p-6 rounded-xl border-2 transition-all text-left ${
        isLocked
          ? 'bg-gray-50 border-gray-200 cursor-not-allowed opacity-60'
          : isCompleted
          ? 'bg-green-50 border-green-300 hover:border-green-400 hover:shadow-lg'
          : 'bg-white border-blue-200 hover:border-blue-400 hover:shadow-lg'
      }`}
    >
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-lg ${
          isLocked
            ? 'bg-gray-200'
            : isCompleted
            ? 'bg-green-100'
            : 'bg-blue-100'
        }`}>
          {isLocked ? (
            <Lock className="text-gray-400" size={28} />
          ) : (
            <Icon className={isCompleted ? 'text-green-600' : 'text-blue-600'} size={28} />
          )}
        </div>

        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-bold text-lg text-gray-800">{title}</h3>
            {isCompleted && (
              <CheckCircle2 className="text-green-600" size={24} />
            )}
          </div>
          <p className="text-gray-600 text-sm mb-2">{subtitle}</p>
          {score !== undefined && (
            <div className="text-sm font-semibold text-green-700">
              Score: {score}%
            </div>
          )}
        </div>
      </div>
    </button>
  );
}
