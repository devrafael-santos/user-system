import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function PublicRoute({ children }) {
  const { auth, isLoading } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (auth && auth.accessToken) {
    return <Navigate to={"/"} replace />;
  }

  return children;
}
