// src/pages/Auth.jsx
import { User, Mail, Lock, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate= useNavigate()
  return (
    // <main
    //   className="relative w-full min-h-[calc(100vh-4rem)] bg-cover bg-center flex items-center justify-center px-4"
    //   style={{
    //     backgroundImage:
    //       "url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d')",
    //   }}
    // >
     <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center px-4"
      style={{
        backgroundImage: "url('/src/assets/bg-2.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Card */}
      <div className="relative w-full h-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 sm:p-8 text-white shadow-xl">
        <h2 className="text-sm text-gray-200">Welcome to</h2>
        <h1 className="text-2xl font-semibold mb-6">HRMS</h1>

        {/* Tabs */}
        <div className="flex gap-2 mb-5">
          <button className="flex-1 py-2 rounded-md border border-white/30 text-sm">
            Log in
          </button>
          <button className="flex-1 py-2 rounded-md bg-blue-600 text-sm font-medium">
            Sign Up
          </button>
        </div>

        {/* Inputs */}
        <form className="space-y-4">
          <Input icon={<User size={18} />} placeholder="Enter Your Name" />
          <Input icon={<Mail size={18} />} placeholder="Enter Email Address" />
          <Input icon={<User size={18} />} placeholder="Enter Profile Name" />
          <Input
            icon={<Lock size={18} />}
            placeholder="Create Password"
            rightIcon={<Eye size={18} />}
          />
          <Input
            icon={<Lock size={18} />}
            placeholder="Confirm Password"
            rightIcon={<Eye size={18} />}
          />

          <button className="w-full mt-3 py-3 bg-gradient-to-r from-blue-500 to-blue-700 rounded-lg font-medium">
            Sign Up
          </button>
        </form>

        <p className="text-center text-sm mt-4 text-gray-200">
          Already have an account?{" "}
          <span className="text-blue-400 cursor-pointer" onClick={() => navigate("/login")}>Log In</span>
        </p>
      </div>
    </div>
  );
};

function Input({ icon, rightIcon, placeholder }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 rounded-lg border border-white/30 bg-white/5">
      {icon}
      <input
        type="text"
        placeholder={placeholder}
        className="flex-1 bg-transparent outline-none text-sm placeholder-gray-300"
      />
      {rightIcon}
    </div>
  );
}

export default Signup;
