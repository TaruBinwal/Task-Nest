// import { Outlet } from "react-router-dom";
// import Sidebar from "../components/Dashboard/Sidebar";
// import Topbar from "../components/Dashboard/Topbar";
// import { getTheme } from "../theme/getTheme";

// const AdminLayout = () => {
//   const theme = getTheme("admin");

//   return (
//     <div className={`flex h-screen ${theme.bg}`}>
//       <Sidebar theme={theme} />
//       <div className="flex-1 flex flex-col">
//         <Topbar theme={theme} />
//         <main className="flex-1 p-4 overflow-y-auto">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// };

// export default AdminLayout;


import { Outlet } from "react-router-dom";
import Sidebar from "../components/Dashboard/Sidebar"; 
import AdminTopbar from "../components/Dashboard/Topbar";

const AdminLayout = () => {
  const theme = {
    sidebar: "bg-white", // Adjust for dark mode later
  };

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <Sidebar theme={theme} />

      {/* Main Content */}
      <div className="flex flex-col flex-1">
        <AdminTopbar />
        <main className="flex-1 p-6 bg-gray-50 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
