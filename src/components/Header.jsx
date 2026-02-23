import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { User } from "lucide-react";

export default function Header() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-3xl font-bold text-white">
          MyLogo
        </h1>

        {/* Navigation */}
        <nav className="flex items-center space-x-8 relative">
          <Link to="/" className="text-white hover:text-yellow-400 transition">
            Home
          </Link>

          <Link to="/about" className="text-white hover:text-yellow-400 transition">
            About
          </Link>

          <Link to="/contact" className="text-white hover:text-yellow-400 transition">
            Contact
          </Link>
          <Link to="/product" className="text-white hover:text-yellow-400 transition">
            Products
          </Link>

          {/* If NOT Logged In */}
          {!user && (
            <Link
              to="/login"
              className="bg-yellow-400 text-black px-4 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition"
            >
              Login
            </Link>
          )}

          {/* If Logged In */}
          {user && (
            <div className="relative">
              <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-2 bg-yellow-400 text-black px-4 py-2 rounded-lg font-semibold"
              >
                <User size={18} />
                {user.name}
              </button>

              {open && (
                <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg text-black">
                  <Link
                    to="/profile"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setOpen(false)}
                  >
                    Profile
                  </Link>

                  <button
                    onClick={() => {
                      logout();
                      setOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
