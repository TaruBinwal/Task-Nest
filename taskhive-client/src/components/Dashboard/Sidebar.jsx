import { NavLink } from "react-router-dom";

const Sidebar = ({ theme }) => {
  const navItems = [
    { to: "/dashboard/admin", label: "Dashboard", icon: "📊" },
    { to: "/dashboard/admin/tasks", label: "Manage Tasks", icon: "📁" },
    { to: "/dashboard/admin/team", label: "Team Management", icon: "👥" },
    { to: "/dashboard/admin/create-task", label: "Create Task", icon: "➕" },
  ];

  return (
    <aside
      className={`w-64 ${theme.sidebar} p-4 hidden md:flex flex-col border-r border-gray-200 bg-white`}
    >
      <h2 className="text-xl font-bold mb-8 text-gray-800">TaskNest Admin</h2>
      <nav className="flex flex-col gap-2">
        {navItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                isActive
                  ? "bg-blue-100 text-blue-700 font-semibold"
                  : "text-gray-700 hover:bg-gray-100 hover:text-blue-600"
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};
export default Sidebar;
