import { MoreHorizontal } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Piechart = () => {
    const browserData = [
        { name: 'Chrome', value: 40, color: '#3b82f6' },
        { name: 'Firefox', value: 25, color: '#f59e0b' },
        { name: 'Edge', value: 20, color: '#ef4444' },
        { name: 'Other', value: 15, color: '#cbd5e1' },
    ];

    return (
        <>
            <div className="flex justify-between mb-4">
                <h3 className="font-bold">Browser Usage</h3>
                <MoreHorizontal className="text-gray-500 cursor-pointer" size={18} />
            </div>
            <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie data={browserData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                            {browserData.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="space-y-2 text-sm">
                {browserData.map(b => (
                    <div key={b.name} className="flex justify-between items-center">
                        <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full" style={{ backgroundColor: b.color }} /> {b.name}</span>
                        <span className="text-gray-400">{(Math.random() * 4000).toFixed(0)}</span>
                    </div>
                ))}
            </div>
        </>
    )
}

export default Piechart
