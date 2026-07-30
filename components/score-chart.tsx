"use client";

import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";

interface ScoreRadarChartProps {
  data: { subject: string; score: number; fullMark: number }[];
}

export function ScoreRadarChart({ data }: ScoreRadarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <RadarChart data={data}>
        <PolarGrid stroke="#1e293b" />
        <PolarAngleAxis
          dataKey="subject"
          tick={{ fill: "#94a3b8", fontSize: 11 }}
        />
        <Radar
          name="Score"
          dataKey="score"
          stroke="#8b5cf6"
          fill="#8b5cf6"
          fillOpacity={0.25}
          strokeWidth={2}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}

interface CompanyBarChartProps {
  data: { company: string; score: number }[];
  selectedCompany?: string;
}

export function CompanyBarChart({ data, selectedCompany }: CompanyBarChartProps) {
  const COLORS = ["#8b5cf6", "#6366f1", "#14b8a6", "#f59e0b", "#ef4444", "#10b981", "#3b82f6"];

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 4, right: 8, left: -10, bottom: 4 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
        <XAxis dataKey="company" tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: "#64748b", fontSize: 10 }} domain={[0, 100]} axisLine={false} tickLine={false} />
        <Tooltip
          contentStyle={{
            background: "#0f172a",
            border: "1px solid #1e293b",
            borderRadius: "12px",
            color: "#e2e8f0",
            fontSize: "12px",
          }}
          formatter={(value: number) => [`${value}%`, "Match Score"]}
        />
        <Bar dataKey="score" radius={[6, 6, 0, 0]}>
          {data.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={entry.company === selectedCompany ? "#8b5cf6" : COLORS[index % COLORS.length]}
              opacity={entry.company === selectedCompany ? 1 : 0.65}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
