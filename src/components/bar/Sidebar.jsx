import React, { useState } from 'react';
import { LayoutDashboard, User, ChevronDown, ChevronRight, X, FileText } from 'lucide-react';
import { Link, useParams, useLocation } from 'react-router';
import { useDashboard } from '../../context/DashboardContext';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const [isDashboardsOpen, setIsDashboardsOpen] = useState(true);
  const [isAuthOpen, setIsAuthOpen] = useState(true);
  const { type } = useParams();
  const location = useLocation();
  const { subMenuItems, subMenuItems2 } = useDashboard()

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 z-40 lg:hidden" onClick={() => setIsOpen(false)} />
      )}

      <aside className={`fixed top-0 left-0 z-50 h-screen w-64 bg-[#1c2434] border-r border-gray-800 transition-transform duration-300
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>

        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white font-bold text-xl uppercase tracking-tighter">
            dk dashboard<span className="bg-blue-600 text-[10px] px-1.5 py-0.5 rounded">PRO</span>
          </div>
          <button className="lg:hidden text-gray-400" onClick={() => setIsOpen(false)}>
            <X size={20} />
          </button>
        </div>

        {/* User Info Section */}
        <Link to={"/profile"} className="px-6 py-4 flex items-center gap-3 border-b border-gray-800/50 mb-4">
          <img src="https://i.pravatar.cc/150?u=a" className="w-9 h-9 rounded-full border border-gray-700 object-cover" alt="profile" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-200 flex items-center justify-between">
              Charles Hall <ChevronDown size={12} className="text-gray-500" />
            </p>
            <p className="text-xs text-gray-500">Designer</p>
          </div>
        </Link>

        <div className="overflow-y-auto h-[calc(100vh-180px)] custom-scrollbar">
          <div className="px-6 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Pages</div>

          <div className="space-y-1">

            {/* Dashboard */}
            <div
              onClick={() => setIsDashboardsOpen(!isDashboardsOpen)}
              className={`flex items-center justify-between px-6 py-3 text-sm cursor-pointer transition-colors
                ${isDashboardsOpen ? 'text-white bg-[#222e3c]' : 'text-gray-400 hover:bg-[#222e3c]'}`}>
              <div className="flex items-center gap-3">
                <LayoutDashboard size={18} />
                <span>Dashboards</span>
              </div>
              {isDashboardsOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            </div>

            {isDashboardsOpen && (
              <div className="mt-1">
                {subMenuItems.map((item) => (
                  <Link
                    key={item.id}
                    to={item.path}
                    onClick={() => window.innerWidth < 1024 && setIsOpen(false)}
                    className={`block pl-14 py-2 text-sm transition-colors ${type === item.id ? 'text-blue-500 font-medium' : 'text-gray-500 hover:text-gray-200'}`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            )}

            {/* Profile */}
            <Link
              to="/profile"
              onClick={() => window.innerWidth < 1024 && setIsOpen(false)}
              className={`flex items-center gap-3 px-6 py-3 text-sm transition-colors hover:bg-[#222e3c] 
                ${location.pathname === '/profile' ? 'text-white bg-[#222e3c]' : 'text-gray-400'}`}
            >
              <User size={18} />
              <span>Profile</span>
            </Link>

            {/* Invoice Link */}
            <Link
              to="/invoice"
              onClick={() => window.innerWidth < 1024 && setIsOpen(false)}
              className={`flex items-center gap-3 px-6 py-3 text-sm transition-colors hover:bg-[#222e3c] 
                ${location.pathname === '/invoice' ? 'text-white bg-[#222e3c]' : 'text-gray-400'}`}
            >
              <FileText size={18} />
              <span>Invoice</span>
            </Link>

            {/* Auth */}
            <div
              onClick={() => setIsAuthOpen(!isAuthOpen)}
              className={`flex items-center justify-between px-6 py-3 text-sm cursor-pointer transition-colors
                ${isAuthOpen ? 'text-white bg-[#222e3c]' : 'text-gray-400 hover:bg-[#222e3c]'}`}>
              <div className="flex items-center gap-3">
                <LayoutDashboard size={18} />
                <span>Auth</span>
              </div>
              {isAuthOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            </div>

            {isAuthOpen && (
              <div className="mt-1">
                {subMenuItems2.map((item) => (
                  <Link
                    key={item.id}
                    to={item.path}
                    onClick={() => window.innerWidth < 1024 && setIsOpen(false)}
                    className={`block pl-14 py-2 text-sm transition-colors ${type === item.id ? 'text-blue-500 font-medium' : 'text-gray-500 hover:text-gray-200'}`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;