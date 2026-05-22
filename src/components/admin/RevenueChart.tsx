"use client";

import { Card } from "@/components/ui/Card";
import { formatPrice } from "@/lib/utils";

interface DataPoint {
  label: string;
  value: number;
}

interface RevenueChartProps {
  data: DataPoint[];
  title?: string;
  period?: string;
}

export function RevenueChart({ data, title = "Doanh thu", period = "7 ngày qua" }: RevenueChartProps) {
  const maxValue = Math.max(...data.map((d) => d.value), 1);

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-500">{period}</p>
        </div>
      </div>
      <div className="flex items-end gap-2 h-48">
        {data.map((point, index) => (
          <div key={index} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
            <span className="text-xs text-gray-500">
              {formatPrice(point.value)}
            </span>
            <div
              className="w-full bg-primary rounded-t-md transition-all hover:bg-primary/80 min-h-[4px]"
              style={{ height: `${(point.value / maxValue) * 80}%` }}
            />
            <span className="text-xs text-gray-400 mt-1">{point.label}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}