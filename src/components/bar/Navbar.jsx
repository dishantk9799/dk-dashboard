import { Menu, Search, ChevronDown, Bell, MessageSquare, Maximize } from 'lucide-react';
import { Link } from 'react-router';

const Navbar = ({ onToggleSidebar }) => {
    return (
        <nav className="flex items-center justify-between bg-[#1c2434] px-4 md:px-6 py-3 border-b border-gray-800 sticky top-0 z-40">

            {/* LEFT SECTION */}
            <div className="flex items-center gap-2 md:gap-6 flex-1 min-w-0">
                <Menu
                    size={20}
                    className="text-gray-400 hover:text-blue-500 duration-200 cursor-pointer flex-shrink-0"
                    onClick={onToggleSidebar}
                />

                <div className="relative flex-1 max-w-[260px] min-w-[100px]">
                    <input
                        type="text"
                        placeholder="Search..."
                        className="bg-[#24303f] text-sm rounded-md py-2 pl-3 md:pl-4 pr-10 w-full focus:outline-none border border-transparent focus:border-blue-500 text-gray-200"
                    />
                    <Search size={16} className="absolute right-3 top-2.5 text-gray-500" />
                </div>

                <div className="hidden xl:flex gap-6 text-sm text-gray-400 whitespace-nowrap">
                    <span className="flex items-center gap-1 cursor-pointer hover:text-white transition-colors">
                        Mega Menu <ChevronDown size={14} />
                    </span>
                    <span className="flex items-center gap-1 cursor-pointer hover:text-white transition-colors">
                        Resources <ChevronDown size={14} />
                    </span>
                </div>
            </div>

            {/* RIGHT SECTION */}
            <div className="flex items-center space-x-3 md:space-x-5 text-gray-400 ml-4">

                <div className="relative cursor-pointer hover:text-white">
                    <Bell size={20} />
                    <span className="absolute -top-1.5 -right-1.5 bg-blue-500 text-[10px] text-white px-1 rounded-full border-2 border-[#1c2434]">
                        4
                    </span>
                </div>
                <MessageSquare size={20} className="hidden lg:block cursor-pointer hover:text-white" />
                <img
                    src="https://flagcdn.com/w40/us.png"
                    className="w-5 h-3.5 object-cover rounded-sm hidden sm:block cursor-pointer"
                    alt="US"
                />

                <Maximize size={20} className="hidden md:block cursor-pointer hover:text-white" />

                <Link to={"/profile"} className="flex-shrink-0 cursor-pointer">
                    <img
                        src="https://i.pravatar.cc/150?u=a"
                        className="w-8 h-8 md:w-9 md:h-9 rounded-full border border-gray-700 object-cover"
                        alt="user"
                    />
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;