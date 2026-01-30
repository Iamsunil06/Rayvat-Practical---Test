import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const user = useSelector((s) => s.auth.user);

  if (!token && !user) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;
