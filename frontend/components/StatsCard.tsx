interface StatsCardProps {
  title: string
  value: number
  icon: string
  trend?: {
    label: string
    value: number
  }
  details?: Array<{
    label: string
    value: number
  }>
}

export default function StatsCard({
  title,
  value,
  icon,
  trend,
  details,
}: StatsCardProps) {
  return (
    <div className="bg-white rounded-apple shadow-apple p-6 hover:shadow-apple-lg transition-all duration-200">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <h3 className="text-4xl font-bold text-gray-900">{value.toLocaleString()}</h3>
        </div>
        <div className="text-4xl">{icon}</div>
      </div>

      {trend && (
        <div className="bg-gray-50 rounded-xl px-4 py-2 mb-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-gray-600">{trend.label}</span>
            <span className="text-sm font-bold text-primary-600">
              +{trend.value}
            </span>
          </div>
        </div>
      )}

      {details && details.length > 0 && (
        <div className="space-y-2">
          {details.map((detail, index) => (
            <div
              key={index}
              className="flex items-center justify-between text-sm"
            >
              <span className="text-gray-600">{detail.label}</span>
              <span className="font-semibold text-gray-900">
                {detail.value.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
