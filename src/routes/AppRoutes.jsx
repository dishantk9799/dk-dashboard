import { Navigate, Route, Routes } from 'react-router'
import Dashboard from '../components/dashboards/Dashboard'
import Profile from '../components/pages/Profile'
import Invoice from '../components/pages/Invoice'
import ResetPassword from '../components/pages/ResetPassword'
import SignIn from '../components/pages/SignIn'
import SignUp from '../components/pages/SignUp'

const AppRoutes = () => {
    return (
        <>
            <Routes>
                {/* Redirect base path to analytics by default */}
                <Route path="/" element={<Navigate to="/dashboard/analytics" replace />} />

                {/* Dynamic Dashboard Route */}
                <Route path="/dashboard/:type" element={<Dashboard />} />

                {/* Normal Route */}
                <Route path="/profile" element={<Profile />} />
                <Route path="/invoice" element={<Invoice />} />
                <Route path="/auth/signup" element={<SignUp />} />
                <Route path="/auth/signin" element={<SignIn />} />
                <Route path="/auth/reset-password" element={<ResetPassword />} />
            </Routes>
        </>
    )
}

export default AppRoutes
