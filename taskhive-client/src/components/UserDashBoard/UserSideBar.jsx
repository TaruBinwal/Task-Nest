import { NavLink } from "react-router-dom";

const UserSidebar = ({ theme }) => {
  const navItems = [
    { to: "/dashboard/user", label: "Home", icon: "🏠" },
    { to: "/dashboard/user/tasks", label: "My Tasks", icon: "📝" },
    { to: "/dashboard/user/team", label: "My Team", icon: "🤝" },
    { to: "/profile", label: "Profile", icon: "👤" },
  ];

  return (
    <aside
      className={`w-64 ${theme.sidebar} p-4 hidden md:flex flex-col border-r border-gray-200 bg-white`}
    >
      <h2 className="text-xl font-bold mb-8 text-gray-800">TaskNest</h2>
      <nav className="flex flex-col gap-2">
        {navItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                isActive
                  ? "bg-green-100 text-green-700 font-semibold"
                  : "text-gray-700 hover:bg-gray-100 hover:text-green-600"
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

export default UserSidebar;
