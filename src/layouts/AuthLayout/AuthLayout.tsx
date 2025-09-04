import React from "react";
import { Outlet } from "react-router-dom";
import "./AuthLayout.scss";
import AuthNav from "../../Components/common/Navbar/AuthNav/AuthNav";

const AuthLayout: React.FC = () => {
    return (
        <>
            <AuthNav />
            <div className="authWrapper">
                <Outlet />
            </div>
        </>
    );
};

export default AuthLayout;
