import React from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = ({ currentUser, setIsLoggedIn, setCurrentUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");

    setIsLoggedIn(false);
    setCurrentUser(null);

    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-xl font-semibold text-gray-800">Dashboard</h1>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition duration-200 font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Welcome back, {currentUser?.username}! 🎉
          </h2>
          <p className="text-gray-600 mb-8 text-lg">
            You have successfully accessed your secure dashboard. This area is
            protected and requires authentication.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
