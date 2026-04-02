import { Link } from 'react-router';

const ResetPassword = () => {
  return (
    <div className="min-h-screen bg-[#151c2c] flex flex-col items-center justify-center p-6 text-gray-300">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Reset password</h1>
        <p className="text-gray-400">Enter your email to reset your password.</p>
      </div>

      <div className="bg-[#1c2434] w-full max-w-md p-8 rounded-sm shadow-xl">
        <form className="space-y-6">
          <div>
            <label className="block text-sm mb-2">Email</label>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="w-full bg-transparent border border-gray-700 rounded-sm py-2.5 px-4 outline-none focus:border-blue-500 transition text-sm"
            />
          </div>

          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-sm font-semibold transition">
            Reset password
          </button>
        </form>
      </div>

      <p className="mt-8 text-sm">
        Don't have an account? <Link to="/auth/signup" className="text-blue-500 hover:underline">Sign up</Link>
      </p>
    </div>
  );
};

export default ResetPassword;