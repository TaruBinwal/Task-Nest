import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PrivateRoute from "./routes/PrivateRoute";
import Dashboard from "./pages/Dashboard";
import TaskList from "./pages/TaskList";
import TeamPage from "./pages/TeamPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      {/* Later: add PrivateRoute and AdminRoute */}
      
      {/* ✅ Protected Route using Outlet */}
      <Route path="/dashboard" element={<PrivateRoute />}>
        <Route index element={<Dashboard />} />
        <Route path="tasks" element={<TaskList />} />
        <Route path="team" element={<TeamPage />} />
        {/* Add more nested routes as needed */}
      </Route>

        <Route path="/dashboard/admin" element={<PrivateRoute />}>
        <Route element={<AdminLayout />}>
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
