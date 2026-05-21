"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { formatINR } from "@/lib/utils";

const colors = ["#2563eb", "#10b981", "#f59e0b", "#ec4899", "#64748b"];

export function SpendingChart({ data }: { data: { name: string; value: number }[] }) {
  return (
    <>
      <div className="h-64 min-h-64 w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
          <PieChart>
            <Pie data={data} innerRadius={58} outerRadius={90} paddingAngle={4} dataKey="value">
              {data.map((entry, index) => <Cell key={entry.name} fill={colors[index % colors.length]} />)}
            </Pie>
            <Tooltip formatter={(value) => formatINR(Number(value))} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {data.map((entry, index) => (
          <div key={entry.name} className="flex items-center gap-2 text-sm font-bold text-slate-600">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: colors[index % colors.length] }} />
            {entry.name}
          </div>
        ))}
      </div>
    </>
  );
}
