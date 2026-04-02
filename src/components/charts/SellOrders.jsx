const SellOrders = () => {
  const sellData = [
    { price: '0.03892501', btc: '1.24864875', sum: '1.26329659' },
    { price: '0.03893754', btc: '0.19373225', sum: '1.45702884' },
    { price: '0.03895189', btc: '0.00011222', sum: '1.45714106' },
    { price: '0.03896593', btc: '0.05366476', sum: '1.51080582' },
    { price: '0.03897932', btc: '0.30856527', sum: '1.81937109' },
    { price: '0.03897933', btc: '0.01276398', sum: '1.83213507' },
    { price: '0.03899180', btc: '0.00029556', sum: '1.83243063' },
    { price: '0.03899784', btc: '0.08005194', sum: '1.91248257' },
    { price: '0.03899998', btc: '0.10106578', sum: '2.01354835' },
    { price: '0.03899999', btc: '0.11699997', sum: '2.13054832' },
  ];

  return (
    <div className="bg-[#1c2434] rounded-sm border border-gray-800/50 flex flex-col h-full">
      <div className="p-5 flex justify-between items-center border-b border-gray-800/50">
        <h3 className="text-white font-bold text-base">Sell Orders</h3>
        <button className="bg-[#24303f] text-gray-400 text-xs px-3 py-1.5 rounded hover:text-white transition-colors">View all</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="text-gray-500 font-medium border-b border-gray-800/50">
              <th className="px-5 py-4">Price</th>
              <th className="px-2 py-4 text-right">BTC</th>
              <th className="px-5 py-4 text-right">Sum(BTC)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/50">
            {sellData.map((item, index) => (
              <tr key={index} className="hover:bg-red-500/5 transition-colors">
                <td className="px-5 py-3 font-mono text-red-400/90">{item.price}</td>
                <td className="px-2 py-3 text-right text-gray-400 font-mono">{item.btc}</td>
                <td className="px-5 py-3 text-right text-gray-400 font-mono">{item.sum}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SellOrders;