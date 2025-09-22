interface ChartDataItem {
  name: string
  value: number
  color: string
}

export function PieChartDonut({ data }: { data: ChartDataItem[] }) {
  const total = data.reduce((sum, item) => sum + item.value, 0)
  const calculateSegments = () => {
    let currentAngle = 0
    return data.map(item => {
      const angle = (item.value / total) * 360
      const segment = {
        start: currentAngle,
        end: currentAngle + angle,
        color: item.color,
        value: item.value,
        name: item.name,
      }
      currentAngle += angle
      return segment
    })
  }

  const segments = calculateSegments()

  return (
    <div className="relative w-64 h-64">
      {/* SVG Donut Chart */}
      <svg className="w-full h-full transform -rotate-90">
        <circle
          cx="50%"
          cy="50%"
          r="35%"
          fill="none"
          stroke="#f3f4f6"
          strokeWidth="20"
        />
        {segments.map((segment, index) => (
          <circle
            key={index}
            cx="50%"
            cy="50%"
            r="35%"
            fill="none"
            stroke={segment.color}
            strokeWidth="20"
            strokeDasharray={`${(segment.end - segment.start) * 0.0174533 * 35} 100`}
            strokeDashoffset={`${-segment.start * 0.0174533 * 35}`}
            className="transition-all duration-500"
          />
        ))}
      </svg>
      
      {/* Center Text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-2xl font-bold">{total}</span>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap justify-center gap-4">
        {data.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-sm text-gray-600">
              {item.name} ({item.value})
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}