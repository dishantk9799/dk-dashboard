import { createContext, useContext } from "react";
import { DollarSign, ShoppingCart, Activity, Truck, Users, Wallet, Bitcoin, Copyright } from "lucide-react";

export const dashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
    const DASHBOARD_DATA = {
        analytics: [
            { title: "Income", value: "$47.482", percentage: "3.65%", info: "Since last week", Icon: DollarSign },
            { title: "Orders", value: "2.542", percentage: "-5.25%", info: "Since last week", Icon: ShoppingCart, isLoss: true },
            { title: "Activity", value: "16.300", percentage: "4.65%", info: "Since last week", Icon: Activity },
            { title: "Revenue", value: "$20.120", percentage: "2.35%", info: "Since last week", Icon: Truck },
        ],
        ecommerce: [
            { title: "Total Sales", value: "$124,500", percentage: "12.5%", info: "Monthly", Icon: DollarSign },
            { title: "Visitors", value: "45.2K", percentage: "5.4%", info: "Daily avg", Icon: Users },
            { title: "Refunds", value: "12", percentage: "-1.2%", info: "Last 30 days", Icon: ShoppingCart, isLoss: true },
            { title: "Conversion", value: "4.2%", percentage: "0.8%", info: "VS last month", Icon: Truck },
        ],
        crypto: [
            { title: "Total balance", value: "$53,252", subValue: "2.30 BTC", percentage: "+6.15%", info: "Since last week", Icon: Wallet },
            { title: "USD/BTC", value: "$23.077,05", subValue: "€22.617,47", volume: "132,691 BTC", Icon: Bitcoin, iconBg: "bg-orange-500" },
            { title: "LTC/BTC", value: "0.00256", subValue: "$59.02", volume: "31,268 BTC", Icon: Copyright, iconBg: "bg-blue-600" },
            { title: "ETH/BTC", value: "0.07334", subValue: "$1,691.76", volume: "32,982 BTC", Icon: Bitcoin, iconBg: "bg-indigo-500" },
        ]
    };

    const subMenuItems = [
        { name: 'Analytics', path: '/dashboard/analytics', id: 'analytics' },
        { name: 'E-commerce', path: '/dashboard/ecommerce', id: 'ecommerce' },
        { name: 'Crypto', path: '/dashboard/crypto', id: 'crypto' },
    ];

    const subMenuItems2 = [
        { name: 'Sign In', path: '/auth/signin', id: 'signin' },
        { name: 'Sign Up', path: '/auth/signup', id: 'signup' },
        { name: 'Reset Password', path: '/auth/reset-Password', id: 'reset-password' },
    ];


    return (
        <dashboardContext.Provider
            value={{
                DASHBOARD_DATA,
                subMenuItems,
                subMenuItems2
            }}
        >{children}
        </dashboardContext.Provider>)
}

export const useDashboard = () => useContext(dashboardContext);