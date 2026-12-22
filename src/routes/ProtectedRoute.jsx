import { Navigate, useLocation } from "react-router-dom";
import { useHospital } from "../context/HospitalContext";
const ProtectedRoute = ({ allowedRole, children }) => {
  const { currentUser } = useHospital();
  const location = useLocation();
  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location.pathname, requiredRole: allowedRole }} replace />;
  }
  if (currentUser.role !== allowedRole) {
    return <Navigate to={`/${currentUser.role}`} replace />;
  }
  return <>{children}</>;
};
export {
  ProtectedRoute
};
