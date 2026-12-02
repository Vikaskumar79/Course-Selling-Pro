import { Navigate } from "react-router-dom";

function ProtectedRoute() {
  return (
    <Navigate
      to="/login"
      replace
      state={{ authUnavailable: true }}
    />
  );
}

export default ProtectedRoute;
