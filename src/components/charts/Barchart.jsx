import { MoreHorizontal } from 'lucide-react';
import { XAxis, YAxis, ResponsiveContainer, BarChart, Bar } from 'recharts';
const Barchart = ({title}) => {
  const barData = [
    { name: 'Jan', val: 45 }, { name: 'Feb', val: 52 }, { name: 'Mar', val: 48 },
    { name: 'Apr', val: 61 }, { name: 'May', val: 55 }, { name: 'Jun', val: 67 },
    { name: 'Jul', val: 72 }, { name: 'Aug', val: 64 }, { name: 'Sep', val: 78 },
    { name: 'Oct', val: 52 }, { name: 'Nov', val: 48 }, { name: 'Dec', val: 82 },
  ];
  
  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold">{title}</h3>
        <MoreHorizontal className="text-gray-500 cursor-pointer" size={18} />
      </div>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={barData}>
            <XAxis dataKey="name" stroke="#4b5563" fontSize={10} tickLine={false} axisLine={false} />
            <YAxis stroke="#4b5563" fontSize={10} tickLine={false} axisLine={false} />
            <Bar dataKey="val" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={8} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>
  )
}

export default Barchart
