export default function StatCard({ title, value, icon: Icon, subtitle }) {
  return (
    <div className="bg-white rounded-xl shadow p-4 flex items-center gap-4">
      {Icon && (
        <div className="p-3 rounded-full bg-blue-100 text-blue-600">
          <Icon size={22} />
        </div>
      )}
      <div>
        <p className="text-xs text-gray-500 uppercase">{title}</p>
        <p className="text-xl font-semibold">{value}</p>
        {subtitle && (
          <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
