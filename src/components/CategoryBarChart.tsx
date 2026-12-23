import { CATEGORY_META } from '@/lib/types';

interface CategoryBarChartProps {
  mediaMin: number;
  exerMin: number;
  studyMin: number;
}

export function CategoryBarChart({ mediaMin, exerMin, studyMin }: CategoryBarChartProps) {
  const rows = [
    { key: 'media', label: CATEGORY_META.media.label, minutes: mediaMin, color: CATEGORY_META.media.color },
    { key: 'exercise', label: CATEGORY_META.exercise.label, minutes: exerMin, color: CATEGORY_META.exercise.color },
    { key: 'study', label: CATEGORY_META.study.label, minutes: studyMin, color: CATEGORY_META.study.color },
  ];
  const total = mediaMin + exerMin + studyMin || 1;

  return (
    <div className="w-full space-y-2.5">
      {rows.map((r) => (
        <div key={r.key} className="flex items-center gap-2.5">
          <span className="w-11 shrink-0 text-[11px] font-medium text-sage-600">{r.label}</span>
          <div className="flex-1 h-2.5 rounded-full bg-sage-100/70 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${r.minutes > 0 ? Math.max((r.minutes / total) * 100, 6) : 0}%`,
                backgroundColor: r.color,
              }}
            />
          </div>
          <span className="w-11 shrink-0 text-right text-[11px] font-semibold text-sage-700 tabular-nums">
            {r.minutes}분
          </span>
        </div>
      ))}
    </div>
  );
}
