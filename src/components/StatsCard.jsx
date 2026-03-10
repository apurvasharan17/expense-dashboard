function StatsCard({ title, value, icon, subtitle }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col gap-3">
      
      {/* Top row - title and icon */}
      <div className="flex items-center justify-between">
        <p className="text-gray-400 text-sm">{title}</p>
        <span className="text-2xl">{icon}</span>
      </div>

      {/* Big number */}
      <h2 className="text-3xl font-bold text-white">{value}</h2>

      {/* Subtitle — simple gray text, no fake trends */}
      <p className="text-gray-500 text-sm">{subtitle}</p>

    </div>
  )
}

export default StatsCard