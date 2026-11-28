import { Check, Clock, CircleDashed } from 'lucide-react';
import { researchConfig, type JourneyStageStatus } from '@/lib/research-config';

const STATUS_META: Record<
  JourneyStageStatus,
  { label: string; icon: typeof Check; textClass: string; surfaceClass: string }
> = {
  completed: {
    label: 'Completed',
    icon: Check,
    textClass: 'text-[#285B3A]',
    surfaceClass: 'bg-[#E5F1E7] text-[#285B3A] border-[#285B3A]/30',
  },
  in_progress: {
    label: 'In Progress',
    icon: Clock,
    textClass: 'text-[#202A23]',
    surfaceClass: 'bg-[#DCECF0] text-[#202A23] border-[#285B3A]/30',
  },
  pending: {
    label: 'Pending',
    icon: CircleDashed,
    textClass: 'text-[#5B685E]',
    surfaceClass: 'bg-[#F8F6EF] text-[#5B685E] border-[#202A23]/15',
  },
};

export function ResearchTimeline() {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-7">
      {researchConfig.journeyStages.map((stage) => {
        const meta = STATUS_META[stage.status];
        const StatusIcon = meta.icon;

        return (
          <li
            key={stage.id}
            className={`flex flex-col justify-between rounded-lg border p-4 ${
              stage.status === 'completed'
                ? 'border-[#285B3A]/25 bg-[#FFFFFF]'
                : stage.status === 'in_progress'
                  ? 'border-[#285B3A]/40 bg-[#FFFFFF]'
                  : 'border-[#202A23]/10 bg-[#F8F6EF]/70'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-[#5B685E] tabular-nums">
                  Stage {stage.stepNumber}
                </span>
                <span
                  className={`inline-flex h-6 w-6 items-center justify-center rounded-full border ${meta.surfaceClass}`}
                  aria-hidden="true"
                >
                  <StatusIcon className="h-3.5 w-3.5" />
                </span>
              </div>

              <h3 className="mt-3 font-serif text-lg leading-snug text-[#202A23]">
                {stage.title}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-[#5B685E]">
                {stage.shortDescription}
              </p>
            </div>

            <div className="mt-4 border-t border-[#202A23]/8 pt-2.5 text-xs font-medium">
              <span className={meta.textClass}>{meta.label}</span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
