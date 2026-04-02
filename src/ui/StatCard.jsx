const StatCard = ({ title, value, subValue, percentage, info, volume, Icon, isLoss, iconBg, isCrypto }) => (
  <div className="bg-[#1c2434] p-5 rounded-sm shadow-sm border border-gray-800/50 flex flex-col h-full">

    {/* Header */}
    <div className="flex justify-between items-start mb-4">
      <span className="text-gray-400 font-medium text-sm">{title}</span>
      <div className={`p-2 rounded-full ${iconBg || 'bg-[#24303f]'} ${iconBg ? 'text-white' : 'text-blue-400'}`}>
        <Icon size={20} />
      </div>
    </div>

    {/* Main */}
    <div className="mb-4">
      <div className="flex items-baseline gap-2 flex-wrap">
        <h2 className="text-2xl font-bold text-white">{value}</h2>
        {/* If it's the 'Total Balance' crypto card, show BTC next to price */}
        {isCrypto && subValue && !volume && (
          <span className="text-gray-500 text-sm font-medium">{subValue}</span>
        )}
      </div>

      {isCrypto && volume && (
        <p className="text-gray-500 text-sm font-medium mt-1">{subValue}</p>
      )}
    </div>

    {/* Footer */}
    <div className="mt-auto flex items-center gap-2">
      {percentage && (
        <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${isLoss ? 'bg-red-900/30 text-red-500' : 'bg-emerald-900/30 text-emerald-500'
          }`}>
          {percentage}
        </span>
      )}

      <span className="text-gray-500 text-xs">
        {isCrypto && volume ? `Volume: ${volume}` : info}
      </span>
    </div>
  </div>
);

export default StatCard;