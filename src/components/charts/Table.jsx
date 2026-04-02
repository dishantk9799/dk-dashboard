import { MoreHorizontal } from 'lucide-react';

const Table = ({title}) => {
    const projects = [
        { id: 1, name: 'Project Apollo', sub: 'Web, UI/UX Design', company: 'Lechters', subCo: 'Real Estate', author: 'Vanessa Tucker', tech: 'HTML, JS, React', status: 65, color: 'bg-emerald-500' },
        { id: 2, name: 'Project Bongo', sub: 'Web', company: 'Cellophane Transportation', subCo: 'Transportation', author: 'William Harris', tech: 'HTML, JS, Vue', status: 33, color: 'bg-red-400' },
        { id: 3, name: 'Project Canary', sub: 'Web, UI/UX Design', company: 'Clemens', subCo: 'Insurance', author: 'Sharon Lessman', tech: 'HTML, JS, Laravel', status: 50, color: 'bg-amber-400' },
        { id: 4, name: 'Project Edison', sub: 'UI/UX Design', company: 'Affinity Investment Group', subCo: 'Finance', author: 'Vanessa Tucker', tech: 'HTML, JS, React', status: 80, color: 'bg-emerald-500' },
    ];

    return (
        <>
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-white">{title}</h3>
                <MoreHorizontal className="text-gray-500 cursor-pointer" size={18} />
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left min-w-[500px] md:min-w-full">
                    <thead>
                        <tr className="text-gray-500 text-xs border-b border-gray-800">
                            <th className="pb-3 font-medium px-2">Name</th>
                            <th className="pb-3 font-medium px-2 hidden sm:table-cell">Company</th>
                            <th className="pb-3 font-medium px-2 hidden md:table-cell">Author</th>
                            <th className="pb-3 font-medium px-2">Status</th>
                            <th className="pb-3 font-medium px-2 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm">
                        {projects.map((p) => (
                            <tr key={p.id} className="border-b border-gray-800 last:border-0 hover:bg-white/5 transition-colors">
                                <td className="py-4 px-2">
                                    <div className="font-bold text-gray-200 whitespace-nowrap">{p.name}</div>
                                    <div className="text-xs text-gray-500">{p.sub}</div>
                                </td>

                                <td className="py-4 px-2 hidden sm:table-cell">
                                    <div className="text-gray-300 whitespace-nowrap">{p.company}</div>
                                    <div className="text-xs text-gray-500">{p.subCo}</div>
                                </td>

                                <td className="py-4 px-2 hidden md:table-cell">
                                    <div className="text-gray-300 whitespace-nowrap">{p.author}</div>
                                    <div className="text-xs text-gray-500">{p.tech}</div>
                                </td>
                                <td className="py-4 px-2">
                                    <span className="text-xs text-gray-400 mb-1 block">{p.status}%</span>
                                    <div className="w-16 sm:w-24 h-1.5 bg-gray-700 rounded-full">
                                        <div
                                            className={`h-full ${p.color} rounded-full`}
                                            style={{ width: `${p.status}%` }}
                                        ></div>
                                    </div>
                                </td>
                                <td className="py-4 px-2 text-right">
                                    <button className="bg-[#24303f] px-3 py-1 rounded text-xs hover:bg-gray-700 border border-gray-700 transition text-gray-300">
                                        View
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default Table
