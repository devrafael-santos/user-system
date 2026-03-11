import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function PrivateRoute({ children, allowedRoles }) {
  const { auth, isLoading } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!auth || !auth.accessToken) {
    return <Navigate to={"/login"} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(auth.role)) {
    return <Navigate to={"/login"} replace />;
  }

  return typeof children === "function" ? children(auth) : children;
}

export default PrivateRoute;
