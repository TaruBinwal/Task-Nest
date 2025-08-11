// src/pages/User/UserHomePage.jsx
import React from "react";
import UserStatsCard from "../../components/UserDashBoard/UserStatsCard";

const UserHomePage = () => {
  const stats = [
    { title: "Recent Tasks", value: 5, color: "from-blue-500 to-blue-300" },
    { title: "Completed", value: 12, color: "from-green-500 to-green-300" },
    { title: "Pending", value: 3, color: "from-yellow-500 to-yellow-300" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat, idx) => (
          <UserStatsCard key={idx} {...stat} />
        ))}
      </div>

      {/* Recent Activity */}
      <div className="bg-white shadow rounded-lg p-4">
        <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
        <ul className="divide-y divide-gray-200">
          <li className="py-2">Task "Design UI" marked as Completed ✅</li>
          <li className="py-2">New Task assigned: "Backend API" 📌</li>
          <li className="py-2">Team meeting scheduled for Friday 📅</li>
        </ul>
      </div>
    </div>
  );
};

export default UserHomePage;
