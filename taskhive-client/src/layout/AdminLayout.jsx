import { Outlet } from "react-router-dom";
import Sidebar from "../components/admin/AdminSidebar";
import Topbar from "../components/admin/AdminTopbar";
import { getTheme } from "../theme/getTheme";

const AdminLayout = () => {
  const theme = getTheme("admin");

  return (
    <div className={`flex h-screen ${theme.bg}`}>
      <Sidebar theme={theme} />
      <div className="flex-1 flex flex-col">
        <Topbar theme={theme} />
        <main className="flex-1 p-4 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
