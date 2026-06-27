import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Wrap any page that should only be visible to logged-in users
const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <p className="loading-text">Loading...</p>;

  return user ? children : <Navigate to="/login" />;
};

export default PrivateRoute;
