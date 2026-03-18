import { useNavigate, Link } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="flex justify-between items-center px-6 py-3 border-b border-gray-200 bg-white">

      <h3 className="text-lg font-semibold text-black cursor-pointer">
        TrueHire
      </h3>

      <div className="flex items-center gap-6 text-sm text-gray-700">

        {role === "seeker" && (
          <>
            <Link to="/jobs" className="hover:text-black transition">
              Search Jobs
            </Link>
            <Link to="/my-applications" className="hover:text-black transition">
              My Applications
            </Link>
            <Link to="/profile" className="hover:text-black transition">
              Profile
            </Link>
          </>
        )}

        {role === "company" && (
          <>
            <Link to="/company" className="hover:text-black transition">
              Dashboard
            </Link>
            <Link to="/company/post" className="hover:text-black transition">
              Post Job
            </Link>
          </>
        )}

        <button
          onClick={logout}
          className="border border-gray-300 px-3 py-1 rounded-md hover:bg-black hover:text-white transition"
        >
          Logout
        </button>

      </div>
    </nav>
  );
};

export default Navbar;