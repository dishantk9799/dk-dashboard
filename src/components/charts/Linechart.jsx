import { XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const Linechart = ({title}) => {
    const lineData = [
        { name: 'Jan', val: 2100 }, { name: 'Feb', val: 1500 }, { name: 'Mar', val: 1600 },
        { name: 'Apr', val: 2000 }, { name: 'May', val: 1700 }, { name: 'Jun', val: 2400 },
        { name: 'Jul', val: 2800 }, { name: 'Aug', val: 2700 }, { name: 'Sep', val: 3200 },
        { name: 'Oct', val: 3900 }, { name: 'Nov', val: 3400 }, { name: 'Dec', val: 3800 },
    ];
    
    return (
        <>
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold">{title}</h3>
                <div className="flex gap-2">
                    <select className="bg-[#24303f] text-xs p-1 px-2 rounded border border-gray-700 outline-none">
                        <option>Jan</option>
                    </select>
                    <div className="relative">
                        <input type="text" placeholder="Search.." className="bg-[#24303f] text-xs p-1 px-2 pr-6 rounded border border-gray-700 w-24" />
                    </div>
                </div>
            </div>
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={lineData}>
                        <defs>
                            <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="name" stroke="#4b5563" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#4b5563" fontSize={12} tickLine={false} axisLine={false} />
                        <Tooltip contentStyle={{ backgroundColor: '#1c2434', border: 'none' }} />
                        <Area type="monotone" dataKey="val" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorVal)" dot={{ r: 4, fill: '#3b82f6' }} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </>
    )
}

export default Linechart
