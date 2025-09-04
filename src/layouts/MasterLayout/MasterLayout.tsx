import React from "react";
import { Outlet } from "react-router-dom";
import DefaultNav from "../../Components/common/Navbar/DefaultNav/DefaultNav";
import './MasterLayout.scss';
import Container from "@mui/material/Container";

const MasterLayout: React.FC = () => {
    return (
        <>
            <div className="masterLayoutWrapper">
                <DefaultNav />
                <div className="contentWrapper">
                    <Container maxWidth="lg" className="contentContainer">
                        <Outlet />
                    </Container>
                </div>
            </div>
        </>
    );
};

export default MasterLayout;
