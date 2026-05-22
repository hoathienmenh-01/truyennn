"use client";

import { Card } from "@/components/ui/Card";
import { formatPrice } from "@/lib/utils";

interface StatItem {
  title: string;
  value: string | number;
  change?: number;
  icon?: React.ReactNode;
  prefix?: string;
}

interface DashboardStatsProps {
  stats: StatItem[];
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <Card key={index} className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {stat.prefix}{typeof stat.value === "number" ? stat.value.toLocaleString("vi-VN") : stat.value}
              </p>
              {stat.change !== undefined && (
                <p
                  className={`text-xs mt-1 ${
                    stat.change >= 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {stat.change >= 0 ? "+" : ""}
                  {stat.change}% so với tháng trước
                </p>
              )}
            </div>
            {stat.icon && (
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                {stat.icon}
              </div>
            )}
          </div>
        </Card>
      ))}
    </div>
  );
}