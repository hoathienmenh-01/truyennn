"use client";

import { formatDate } from "@/lib/utils";

interface TimelineStep {
  status: string;
  label: string;
  date?: string;
  description?: string;
  completed: boolean;
  current: boolean;
}

interface OrderTimelineProps {
  steps: TimelineStep[];
}

export function OrderTimeline({ steps }: OrderTimelineProps) {
  return (
    <div className="relative">
      {steps.map((step, index) => (
        <div key={step.status} className="flex gap-4 pb-6 last:pb-0">
          {/* Line + Dot */}
          <div className="flex flex-col items-center">
            <div
              className={`w-3 h-3 rounded-full border-2 flex-shrink-0 ${
                step.completed
                  ? "bg-primary border-primary"
                  : step.current
                  ? "bg-white border-primary"
                  : "bg-white border-gray-300"
              }`}
            />
            {index < steps.length - 1 && (
              <div
                className={`w-0.5 flex-1 mt-1 ${
                  step.completed ? "bg-primary" : "bg-gray-200"
                }`}
              />
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0 pb-2">
            <div className="flex items-center gap-2">
              <p
                className={`text-sm font-medium ${
                  step.completed || step.current ? "text-gray-900" : "text-gray-400"
                }`}
              >
                {step.label}
              </p>
              {step.current && (
                <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                  Hiện tại
                </span>
              )}
            </div>
            {step.date && (
              <p className="text-xs text-gray-500 mt-0.5">{formatDate(step.date)}</p>
            )}
            {step.description && (
              <p className="text-xs text-gray-500 mt-0.5">{step.description}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}