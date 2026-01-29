import { Link, useLocation } from "react-router-dom";

const AuthTabs = () => {
  const { pathname } = useLocation();

  return (
    <div className="flex gap-3 mb-6">
      <Link
        to="/login"
        className={`flex-1 py-2 rounded-md text-center font-medium ${
          pathname === "/login"
            ? "bg-gradient-to-r from-blue-500 to-blue-800 text-white"
            : "border border-white/50 text-white"
        }`}
      >
        Log In
      </Link>

      <Link
        to="/signup"
        className={`flex-1 py-2 rounded-md text-center font-medium ${
          pathname === "/signup"
            ? "bg-gradient-to-r from-blue-500 to-blue-800 text-white"
            : "border border-white/50 text-white"
        }`}
      >
        Sign Up
      </Link>
    </div>
  );
};

export default AuthTabs;
