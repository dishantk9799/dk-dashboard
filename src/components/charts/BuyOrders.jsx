const BuyOrders = () => {
    const buyData = [
        { price: '0.03892000', btc: '0.00873616', sum: '0.00873616' },
        { price: '0.03890500', btc: '2.58305468', sum: '2.59179084' },
        { price: '0.03890132', btc: '2.19999989', sum: '4.79179073' },
        { price: '0.03890053', btc: '0.00322305', sum: '4.79501378' },
        { price: '0.03889706', btc: '0.60738409', sum: '5.40239787' },
        { price: '0.03888117', btc: '0.49926179', sum: '5.90165966' },
        { price: '0.03885500', btc: '0.03877729', sum: '5.94043695' },
        { price: '0.03884325', btc: '0.00798318', sum: '5.94842013' },
        { price: '0.03883474', btc: '0.29455407', sum: '6.24297420' },
        { price: '0.03881616', btc: '0.00970404', sum: '6.25267824' },
    ];

    return (
        <div className="bg-[#1c2434] rounded-sm border border-gray-800/50 flex flex-col h-full">
            <div className="p-5 flex justify-between items-center border-b border-gray-800/50">
                <h3 className="text-white font-bold text-base">Buy Orders</h3>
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
                        {buyData.map((item, index) => (
                            <tr key={index} className="hover:bg-emerald-500/5 transition-colors">
                                <td className="px-5 py-3 font-mono text-emerald-400/90">{item.price}</td>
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

export default BuyOrders;