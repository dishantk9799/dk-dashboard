import { Link } from 'react-router';

const SignIn = () => {
  return (
    <div className="min-h-screen bg-[#151c2c] flex flex-col items-center justify-center p-6 text-gray-300">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Welcome back!</h1>
        <p className="text-gray-400">Sign in to your account to continue</p>
      </div>

      <div className="bg-[#1c2434] w-full max-w-md p-8 rounded-sm shadow-xl">

        {/* Buttons */}
        <div className="space-y-3 mb-6">
          <button className="w-full bg-[#e15b49] hover:bg-[#d14b39] text-white py-2.5 rounded-sm font-medium flex items-center justify-center gap-2 transition">
            <span className="font-bold">G</span> Sign in with Google
          </button>
          <button className="w-full bg-[#4064ad] hover:bg-[#365492] text-white py-2.5 rounded-sm font-medium flex items-center justify-center gap-2 transition">
            <span className="font-bold">f</span> Sign in with Facebook
          </button>
          <button className="w-full bg-[#2f2f2f] hover:bg-[#252525] text-white py-2.5 rounded-sm font-medium flex items-center justify-center gap-2 transition">
            <div className="grid grid-cols-2 gap-0.5 w-3">
              <div className="w-1 h-1 bg-white"></div><div className="w-1 h-1 bg-white"></div>
              <div className="w-1 h-1 bg-white"></div><div className="w-1 h-1 bg-white"></div>
            </div> Sign in with Microsoft
          </button>
        </div>

        <div className="flex items-center my-6">
          <div className="flex-1 border-t border-gray-700"></div>
          <span className="px-4 text-xs text-gray-500 font-bold">OR</span>
          <div className="flex-1 border-t border-gray-700"></div>
        </div>

        {/* Form */}
        <form className="space-y-5">
          <div>
            <label className="block text-sm mb-2">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-transparent border border-gray-700 rounded-sm py-2.5 px-4 outline-none focus:border-blue-500 transition text-sm"
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full bg-transparent border border-gray-700 rounded-sm py-2.5 px-4 outline-none focus:border-blue-500 transition text-sm"
            />
            <Link to="/reset-password" name="p" className="text-xs text-blue-500 mt-2 inline-block hover:underline">Forgot password?</Link>
          </div>

          <div className="flex items-center gap-2">
            <input type="checkbox" id="remember" className="w-4 h-4 rounded border-gray-700 bg-transparent text-blue-600 focus:ring-0" />
            <label htmlFor="remember" className="text-sm cursor-pointer">Remember me</label>
          </div>

          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-sm font-semibold transition mt-4">
            Sign in
          </button>
        </form>
      </div>

      <p className="mt-8 text-sm">
        Don't have an account? <Link to="/auth/signup" className="text-blue-500 hover:underline">Sign up</Link>
      </p>
    </div>
  );
};

export default SignIn;