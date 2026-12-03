"use client";

import { Label, Pie, PieChart } from "recharts";
import type { TaskStatus } from "@/lib/generated/prisma";
import { taskStats, taskStatusVariant } from "@/utils";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "../ui/chart";

const chartConfig = Object.fromEntries(
  taskStats.map(({ status, label }) => [status, { label, color: taskStatusVariant[status] }]),
);

export function TaskDistributionChart({ counts }: { counts: Partial<Record<TaskStatus, number>> }) {
  const data = taskStats
    .map(({ status, label }) => ({
      status,
      label,
      value: counts[status] ?? 0,
      fill: taskStatusVariant[status],
    }))
    .filter(item => item.value > 0);
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Tasks by status</CardTitle>
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <p className="text-sm text-muted-foreground">No tasks yet.</p>
        ) : (
          <>
            <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[250px]">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                <Pie data={data} dataKey="value" nameKey="status" innerRadius={60}>
                  <Label
                    content={({ viewBox }) => {
                      if (!viewBox || !("cx" in viewBox)) return null;
                      return (
                        <text
                          x={viewBox.cx}
                          y={viewBox.cy}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          className="fill-foreground text-3xl font-semibold"
                        >
                          {total.toLocaleString()}
                        </text>
                      );
                    }}
                  />
                </Pie>
              </PieChart>
            </ChartContainer>
            <ul className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
              {data.map(item => (
                <li key={item.status} className="flex items-center gap-2">
                  <span aria-hidden="true" className="size-2 rounded-full" style={{ backgroundColor: item.fill }} />
                  <span>{item.label} ({item.value})</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </CardContent>
    </Card>
  );
}
