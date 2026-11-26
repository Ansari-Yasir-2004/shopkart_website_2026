import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const ProtectedRoutes = ({ children }) => {
  const isLogin = useSelector((state) => state.isAuth);

  return isLogin ? children : <Navigate to={"/login"} />;
};

export default ProtectedRoutes;
