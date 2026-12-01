import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './auth/AuthContext';
import ProtectedRoute from './auth/ProtectedRoute';
import Layout from './components/Layout';
import Login from './pages/Login';
import CreateModel from "./pages/CreateModel";
import CreateManager from "./pages/CreateManager";
import JobList from './pages/JobList';
import CreateJob from "./pages/CreateJob";
import JobDetails from "./pages/JobDetails";
import JobExpenses from "./pages/JobExpenses";
import MyJobs from "./pages/MyJobs";
import AddExpense from "./pages/AddExpense";

function Home() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={user.role === "Manager" ? "/jobs" : "/my-jobs"} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Home />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route element={<ProtectedRoute role="Manager" />}>
            <Route path="/jobs" element={<JobList />} />
            <Route path="/jobs/new" element={<CreateJob />} />
            <Route path="/jobs/:id" element={<JobDetails />} />
            <Route path="/jobs/:id/expenses" element={<JobExpenses />} />
            <Route path="/models/new" element={<CreateModel />} />
            <Route path="/managers/new" element={<CreateManager />} />
          </Route>
          <Route element={<ProtectedRoute role="Model" />}>
            <Route path="/my-jobs" element={<MyJobs />} />
            <Route path="/my-jobs/:id/expense" element={<AddExpense />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}