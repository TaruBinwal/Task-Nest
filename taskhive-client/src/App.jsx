import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PrivateRoute from "./routes/PrivateRoute";

// User pages
import UserLayout from "./layout/UserLayout";
import UserHomePage from "./pages/User/UserHomePage";
import MyTasks from "./pages/User/MyTask";
import MyTeam from "./pages/User/MyTeam";

// Admin pages
import AdminLayout from "./layout/AdminLayout";
import AdminHomePage from "./pages/admin/AdminHomePage";
import ManageTasks from "./pages/admin/ManageTask";
import TeamManagement from "./pages/admin/TeamManagement";
import CreateTask from "./pages/admin/CreateTask";
// <Route path="/" element={<Login />} />
function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<UserLayout />}>
  <Route index element={<UserHomePage />} />
</Route>
     
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* ✅ Protected routes */}
      <Route path="/dashboard" element={<PrivateRoute />}>
        {/* 🟦 USER layout & pages */}
       <Route path="user" element={<UserLayout />}>
          <Route index element={<UserHomePage />} />
          <Route path="tasks" element={<MyTasks />} />
          <Route path="team" element={<MyTeam />} />
        </Route>
        {/* 🟥 ADMIN layout & pages */}
        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<AdminHomePage />} />
          <Route path="tasks" element={<ManageTasks />} />
          <Route path="team" element={<TeamManagement />} />
          <Route path="create-task" element={<CreateTask />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
