"use client"

import { Cell, Label, Pie, PieChart } from "recharts"

interface ChartDataItem {
  name: string
  value: number
  color: string
  [key: string]: string | number  // Add index signature
}

interface PieChartDonutProps {
  data: ChartDataItem[]
  width?: number
  height?: number
}

export function PieChartDonut({ data, width = 250, height = 250 }: PieChartDonutProps) {
  const CustomLabel = ({ cx, cy, value }: any) => {
    return (
      <text
        x={cx}
        y={cy}
        textAnchor="middle"
        dominantBaseline="central"
        className="text-base font-medium fill-gray-900"
      >
        {value}
      </text>
    )
  }

  return (
    <div className="h-full w-full">
      <PieChart width={width} height={height}>
        <Pie
          data={data}
          cx={width / 2}
          cy={height / 2}
          innerRadius={60}
          outerRadius={80}
          paddingAngle={5}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
          <Label content={<CustomLabel />} position="center" />
        </Pie>
      </PieChart>
      <div className="mt-4 flex flex-wrap justify-center gap-4">
        {data.map((entry, index) => (
          <div key={`legend-${index}`} className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-sm text-gray-600">
              {entry.name} ({entry.value})
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}