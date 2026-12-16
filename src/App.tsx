import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import FacultyMonitor from "./pages/FacultyMonitor";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Marks from "./pages/Marks";
import Overview from "./pages/Overview";
import Placements from "./pages/Placements";
import Profile from "./pages/Profile";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />}>
              <Route index element={<Overview />} />
              <Route path="marks" element={<Marks />} />
              <Route path="placements" element={<Placements />} />
              <Route path="profile/:id" element={<Profile />} />

              <Route element={<ProtectedRoute allowedRoles={["faculty"]} />}>
                <Route path="faculty" element={<FacultyMonitor />} />
              </Route>
            </Route>
          </Route>

          <Route
            path="*"
            element={
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                  404 - Page Not Found
                </h1>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  The requested Placement Tracking System page does not exist.
                </p>
              </div>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
