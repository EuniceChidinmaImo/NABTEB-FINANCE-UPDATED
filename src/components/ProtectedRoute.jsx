import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import PageNotFound from "../pages/404";

const ProtectedRoute = ({roles}) => {
    const user = useSelector((state) => state?.auth?.user);
    if (!user?.token) {
        return <Navigate to="/" replace />;
    }

    const hasMatch = roles.some(element => user?.roleString.includes(element));

    if(!hasMatch) {
        return (
        <PageNotFound 
        errorCode="Invalid Route" 
        title="You shouldn't be here" 
        desc="You are not authorize or do not have sufficient permission to view this resource."/>
        )
    }

  return(
      <Outlet />
    )
};

export default ProtectedRoute;