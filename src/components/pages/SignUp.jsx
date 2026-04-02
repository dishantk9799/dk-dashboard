import { Link } from 'react-router';

const SignUp = () => {
  return (
    <div className="min-h-screen bg-[#151c2c] flex flex-col items-center justify-center p-6 text-gray-300">
      <div className="text-center mb-8 max-w-sm">
        <h1 className="text-3xl font-bold text-white mb-2">Get started</h1>
        <p className="text-gray-400 text-sm leading-relaxed">Start creating the best possible user experience for you customers.</p>
      </div>

      <div className="bg-[#1c2434] w-full max-w-md p-8 rounded-sm shadow-xl">
        <div className="space-y-3 mb-6">
          <button className="w-full bg-[#e15b49] text-white py-2.5 rounded-sm font-medium flex items-center justify-center gap-2 transition">
            <span className="font-bold">G</span> Sign up with Google
          </button>
          <button className="w-full bg-[#4064ad] text-white py-2.5 rounded-sm font-medium flex items-center justify-center gap-2 transition">
            <span className="font-bold">f</span> Sign up with Facebook
          </button>
          <button className="w-full bg-[#2f2f2f] text-white py-2.5 rounded-sm font-medium flex items-center justify-center gap-2 transition">
            <div className="grid grid-cols-2 gap-0.5 w-3">
               <div className="w-1 h-1 bg-white"></div><div className="w-1 h-1 bg-white"></div>
               <div className="w-1 h-1 bg-white"></div><div className="w-1 h-1 bg-white"></div>
            </div> Sign up with Microsoft
          </button>
        </div>

        <div className="flex items-center my-6">
          <div className="flex-1 border-t border-gray-700"></div>
          <span className="px-4 text-xs text-gray-500 font-bold">OR</span>
          <div className="flex-1 border-t border-gray-700"></div>
        </div>

        <form className="space-y-5">
          <div>
            <label className="block text-sm mb-2">Full name</label>
            <input type="text" placeholder="Enter your name" className="w-full bg-transparent border border-gray-700 rounded-sm py-2.5 px-4 outline-none focus:border-blue-500 text-sm" />
          </div>
          <div>
            <label className="block text-sm mb-2">Email</label>
            <input type="email" placeholder="Enter your email" className="w-full bg-transparent border border-gray-700 rounded-sm py-2.5 px-4 outline-none focus:border-blue-500 text-sm" />
          </div>
          <div>
            <label className="block text-sm mb-2">Password</label>
            <input type="password" placeholder="Enter password" className="w-full bg-transparent border border-gray-700 rounded-sm py-2.5 px-4 outline-none focus:border-blue-500 text-sm" />
          </div>

          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-sm font-semibold transition mt-4">
            Sign up
          </button>
        </form>
      </div>

      <p className="mt-8 text-sm">
        Already have account? <Link to="/auth/signin" className="text-blue-500 hover:underline">Log In</Link>
      </p>
    </div>
  );
};

export default SignUp;