import { lazy, Suspense } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Layout } from "./components/Layout/Layout";
import { PageLoader } from "./components/Spinner/Spinner";
import { useAuth } from "./context/AuthContext";
import Login from "./pages/Login/Login";

const Dashboard = lazy(() => import("./pages/Dashboard/Dashboard"));
const Entries = lazy(() => import("./pages/Entries/Entries"));

function RequireLogin() {
  const { token } = useAuth();
  const location = useLocation();

  if (!token)
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return <Layout />;
}

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<RequireLogin />}>
          <Route index element={<Dashboard />} />
          <Route path="entries" element={<Entries />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
