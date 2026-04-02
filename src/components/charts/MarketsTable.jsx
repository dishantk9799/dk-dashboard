import { Star, MoreHorizontal } from 'lucide-react';

const MarketsTable = () => {
  const marketData = [
    { coin: 'ETH', price: '0.02309756', volume: '427.563', change: '+1.91', isFav: true },
    { coin: 'XRP', price: '0.00002205', volume: '132.691', change: '+0.64', isFav: true },
    { coin: 'ETC', price: '0.00077779', volume: '32.982', change: '-6.71', isFav: true },
    { coin: 'LTC', price: '0.00485685', volume: '31.268', change: '+1.88', isFav: true },
    { coin: 'XMR', price: '0.00700518', volume: '28.567', change: '-1.26', isFav: true },
    { coin: 'BSC', price: '0.02105473', volume: '25.960', change: '+0.10', isFav: false },
    { coin: 'ABC', price: '0.02613303', volume: '21.597', change: '-3.20', isFav: false },
    { coin: 'TRX', price: '0.00000165', volume: '14.106', change: '-0.61', isFav: false },
    { coin: 'SC', price: '0.00000026', volume: '9.531', change: '+13.04', isFav: false },
    { coin: 'OMG', price: '0.00019483', volume: '8.820', change: '+3.67', isFav: false },
    { coin: 'CHR', price: '0.00000223', volume: '7.428', change: '-4.21', isFav: false },
    { coin: 'AVA', price: '0.00003667', volume: '6.863', change: '+13.60', isFav: false },
  ];

  return (
    <div className="bg-[#1c2434] rounded-sm border border-gray-800/50 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 flex justify-between items-center border-b border-gray-800/50">
        <h3 className="text-white font-bold text-sm">Markets</h3>
        <button className="text-gray-500 hover:text-white">
          <MoreHorizontal size={18} />
        </button>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="text-gray-500 font-medium border-b border-gray-800/50">
              <th className="px-4 py-3 w-10 text-center"><Star size={14} /></th>
              <th className="px-2 py-3">Coin</th>
              <th className="px-2 py-3 text-right">Price</th>
              <th className="px-2 py-3 text-right">Volume</th>
              <th className="px-4 py-3 text-right">Change</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/50">
            {marketData.map((item, index) => (
              <tr key={index} className="hover:bg-gray-800/20 transition-colors cursor-pointer">
                <td className="px-4 py-3 text-center">
                  <Star 
                    size={14} 
                    className={item.isFav ? "fill-gray-400 text-gray-400" : "text-gray-600"} 
                  />
                </td>
                <td className="px-2 py-3 text-gray-300 font-semibold">{item.coin}</td>
                <td className="px-2 py-3 text-right text-gray-400 font-mono">{item.price}</td>
                <td className="px-2 py-3 text-right text-gray-400 font-mono">{item.volume}</td>
                <td className={`px-4 py-3 text-right font-medium ${
                  item.change.startsWith('+') ? 'text-emerald-500' : 'text-red-500'
                }`}>
                  {item.change}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MarketsTable;