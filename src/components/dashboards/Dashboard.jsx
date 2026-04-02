import StatCard from '../../ui/StatCard';
import Footer from '../../ui/Footer';
import Linechart from '../charts/Linechart';
import Piechart from '../charts/Piechart';
import Table from '../charts/Table';
import Barchart from '../charts/Barchart';
import { useParams } from 'react-router';
import Cryptochart from '../charts/Cryptochart';
import MarketsTable from '../charts/MarketsTable';
import SellOrders from '../charts/SellOrders';
import BuyOrders from '../charts/BuyOrders';
import SalesMap from '../charts/SalesMap';
import { useDashboard } from '../../context/DashboardContext';

const Dashboard = () => {
    const { DASHBOARD_DATA } = useDashboard()
    const { type } = useParams();
    const currentData = DASHBOARD_DATA[type] || DASHBOARD_DATA.analytics;

    return (
        <>
            <main className="max-w-[1600px] mx-auto p-6 duration-300">

                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-2xl font-bold text-white mb-8 capitalize">
                        {type || 'Analytics'} <span className="font-normal text-gray-400">Dashboard</span>
                    </h1>
                    <div className="flex gap-3">
                        <button className="bg-[#1c2434] px-4 py-2 rounded text-sm font-medium border border-gray-800 hover:bg-gray-800 transition">Invite a Friend</button>
                        <button className="bg-blue-600 px-4 py-2 rounded text-sm font-medium text-white hover:bg-blue-700 transition">New Project</button>
                    </div>
                </div>

                {/* StatCards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                    {currentData.map((card, index) => (
                        <StatCard
                            key={index}
                            {...card}
                            isCrypto={type === 'crypto'} // Pass a flag to the card
                        />
                    ))}
                </div>

                {/* Top Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">

                    {/* Chart 1*/}
                    <div className="lg:col-span-8 bg-[#1c2434] p-6 rounded-sm border border-gray-800/50">
                        {type === 'crypto' ? <Cryptochart /> : type === 'ecommerce' ? <Table title="Top Selling Products" /> : <Linechart title="Recent Movement" />}
                    </div>

                    {/* Chart 2*/}
                    <div className="lg:col-span-4 grid gap-6">
                        <div className="bg-[#1c2434] p-6 rounded-sm border border-gray-800/50">
                            {type === 'crypto' ? <SellOrders /> : type === 'ecommerce' ? <Linechart title="Total Revenue" /> : <Piechart />}
                        </div>
                    </div>
                </div>

                {/* Down Chart */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                    {/* chart 3 */}
                    <div className="lg:col-span-8 bg-[#1c2434] p-4 md:p-6 rounded-sm border border-gray-800/50">
                        {type === 'crypto' ? <MarketsTable /> : type === 'ecommerce' ? <SalesMap /> : <Table title="Latest Projects" />}
                    </div>

                    {/* Chart 4 */}
                    <div className="lg:col-span-4 bg-[#1c2434] p-6 rounded-sm border border-gray-800/50">
                        {type === 'crypto' ? <BuyOrders /> : type === 'ecommerce' ? <Barchart title="Sales/Revenue" /> : <Barchart title="Monthly Sales" />}
                    </div>
                </div>
            </main>

            {/* Footer */}
            <Footer />
        </>
    )
}

export default Dashboard
