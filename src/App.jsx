import { useState } from 'react';
import Navbar from './components/bar/Navbar'
import Sidebar from './components/bar/Sidebar'
import AppRoutes from './routes/AppRoutes'

const App = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex min-h-screen bg-[#0b1120] text-gray-200 font-sans duration-300 overflow-x-hidden">

      {/* SIDEBAR */}
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 
        ${isSidebarOpen ? 'lg:ml-64' : 'ml-0'}`}>

        {/* NAVBAR */}
        <Navbar onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

        {/* ROUTES */}
        <div className="flex-1">
          <AppRoutes />
        </div>
      </div>
    </div>
  )
}

export default App