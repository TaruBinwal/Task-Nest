import { NavLink } from "react-router-dom";

const Sidebar = ({ theme }) => {
  return (
    <aside className={`w-64 ${theme.sidebar} text-white p-4 hidden md:block`}>
      <h2 className="text-xl font-bold mb-6">TaskNest Admin</h2>
      <nav className="flex flex-col gap-3">
        <NavLink to="/dashboard/admin" className="hover:text-yellow-400">
          📊 Dashboard
        </NavLink>
        <NavLink to="/dashboard/admin/tasks" className="hover:text-yellow-400">
          📁 Manage Tasks
        </NavLink>
        <NavLink to="/dashboard/admin/team" className="hover:text-yellow-400">
          👥 Team Management
        </NavLink>
        <NavLink to="/dashboard/admin/create-task" className="hover:text-yellow-400">
          ➕ Create Task
        </NavLink>
      </nav>
    </aside>
  );
};


export default Sidebar;
