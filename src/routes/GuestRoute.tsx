import { Navigate } from "react-router-dom";
import { useAppSelector } from "../state/store/hook"; 
import type { ReactElement } from "react";

interface GuestRouteProps {
  children: ReactElement;
}

const GuestRoute = ({ children }: GuestRouteProps) => {
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default GuestRoute;
