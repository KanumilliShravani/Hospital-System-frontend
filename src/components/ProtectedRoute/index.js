import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = ({ allowRoles }) => {
  const token = localStorage.getItem("token");

  let user = null;
  try {
    const rawUser = localStorage.getItem("user");
    user = rawUser ? JSON.parse(rawUser) : null;
  } catch (e) {
    user = null;
  }

  if (!token) {
    return <Navigate to="/login" replace />;
  }
  console.log("user:", user, "allowRoles:", allowRoles);

  if (allowRoles && !allowRoles.includes(user?.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
