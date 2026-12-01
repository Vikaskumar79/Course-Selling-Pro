import { Navigate } from "react-router-dom";
import { getAuthSession } from "../utils/auth";
function ProtectedRoute({ allowedRole, children }) {
  const session = getAuthSession();

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && session.role !== allowedRole) {
    return (
      <Navigate
        to={session.role === "admin" ? "/admin" : "/dashboard"}
        replace
      />
    );
  }

  return children;
}

export default ProtectedRoute;