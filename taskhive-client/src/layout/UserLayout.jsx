import { Outlet } from "react-router-dom";
import UserSidebar from "../components/UserDashBoard/UserSideBar";
import UserTopbar from "../components/UserDashBoard/UserTopbar";

const UserLayout = () => {
  const theme = {
    sidebar: "bg-white", // You can change this later for dark mode
  };

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <UserSidebar theme={theme} />

      {/* Main Content */}
      <div className="flex flex-col flex-1">
        {/* Topbar */}
        <UserTopbar />

        {/* Page Content */}
        <main className="flex-1 p-6 bg-gray-50 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default UserLayout;
