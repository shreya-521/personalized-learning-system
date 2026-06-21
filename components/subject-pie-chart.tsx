"use client"

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"

type Subject = {
  id: number
  name: string
  progress: number
}

interface SubjectPieChartProps {
  subjects: Subject[]
}

export function SubjectPieChart({ subjects }: SubjectPieChartProps) {
  // Generate chart data from subjects
  const data = subjects.map((subject) => ({
    name: subject.name,
    value: subject.progress,
  }))

  // Generate colors for each subject
  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8", "#82ca9d"]

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip formatter={(value) => [`${value}%`, "Progress"]} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  )
}
