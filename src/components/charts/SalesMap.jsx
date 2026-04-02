import { ChevronDown, Plus, Minus } from 'lucide-react';

const SalesMap = () => {
  const markers = [
    { name: "San Francisco", top: "45%", left: "8%" },
    { name: "Phoenix", top: "65%", left: "18%" },
    { name: "Dallas", top: "72%", left: "48%" },
    { name: "St. Louis", top: "52%", left: "58%" },
    { name: "New York", top: "40%", left: "88%" },
  ];

  return (
    <div className="bg-[#1c2434] p-6 rounded-sm border border-gray-800/50 h-full flex flex-col">

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
        <h3 className="text-white font-bold text-lg">Sales by State</h3>

        <div className="flex items-center gap-2 w-full md:w-auto">
          {/* Month Dropdown */}
          <div className="relative">
            <select className="appearance-none bg-[#24303f] text-gray-300 text-xs py-2 pl-3 pr-8 rounded border border-gray-700 outline-none cursor-pointer w-24">
              <option>Jan</option>
              <option>Feb</option>
            </select>
            <ChevronDown size={14} className="absolute right-2 top-2.5 text-gray-500 pointer-events-none" />
          </div>

          {/* Search Input */}
          <div className="relative flex-1 md:flex-none">
            <input
              type="text"
              placeholder="Search.."
              className="bg-[#24303f] text-gray-300 text-xs py-2 pl-3 pr-3 rounded border border-gray-700 outline-none w-full md:w-40 focus:border-blue-500 transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className="relative w-full flex-1 min-h-[300px] overflow-hidden">

        {/* Zoom Controls Overlay */}
        <div className="absolute top-0 left-0 z-20 flex flex-col gap-1">
          <button className="bg-gray-700/80 hover:bg-gray-600 text-white p-1 rounded-sm shadow-md">
            <Plus size={12} strokeWidth={3} />
          </button>
          <button className="bg-gray-700/80 hover:bg-gray-600 text-white p-1 rounded-sm shadow-md">
            <Minus size={12} strokeWidth={3} />
          </button>
        </div>

        <div className="absolute inset-0 w-full h-full flex items-center justify-center">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/1/1a/Blank_US_Map_%28states_only%29.svg"
            alt="US Map"
            className="w-full h-full object-contain opacity-30 select-none pointer-events-none"
            style={{ filter: 'invert(80%) sepia(20%) saturate(1000%) hue-rotate(180deg) brightness(0.6)' }}
          />
        </div>

        {/* Blue Markers Overlay */}
        {markers.map((marker, index) => (
          <div
            key={index}
            className="absolute -translate-x-1/2 -translate-y-1/2 group z-10"
            style={{ top: marker.top, left: marker.left }}
          >
            {/* Pulsing Halo Effect */}
            <div className="absolute inset-0 w-8 h-8 -translate-x-1/2 -translate-y-1/2 bg-blue-500/20 rounded-full animate-pulse" />

            {/* Center Dot */}
            <div className="relative w-3.5 h-3.5 bg-blue-600 rounded-full border-2 border-[#1c2434] shadow-lg cursor-pointer hover:scale-125 transition-transform" />

            {/* Simple Tooltip on Hover */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-gray-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl border border-gray-700">
              {marker.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SalesMap;