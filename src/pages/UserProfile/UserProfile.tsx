import { Divider } from "@mui/material";
import "./UserProfile.scss";

import Paper from "@mui/material/Paper";
import React from "react";

const UserProfile: React.FC = () => {
    return (
        <Paper className="profileSec">
            <div className="titleSec">
                <h1>My Profile</h1>
                <div className="edit">
                    <img src="src\assets\images\icons\edit.png" alt="" />
                    <p>edit</p>
                </div>
            </div>
            <Divider />
            <Paper className="avatar_name">
                <div className="content">
                    <img src="src\assets\images\avatar\avatar1.png" alt="" />
                    <div className="tenant info">
                        <h2>Arun</h2>
                        <h4>Tenant</h4>
                    </div>
                </div>
            </Paper>
            <Paper className="personalInfo">
                <h3>Personal Info</h3>
                <div className="name">
                    <p>Name</p>
                    <h4>Arun Chripssan</h4>
                </div>
                <div className="contactInfo">
                    <div className="phone">
                        <p>Contact Number</p>
                        <h4>9245866668</h4>
                    </div>
                    <div className="email">
                        <p>Email Address</p>
                        <h4>arun@gmail.com</h4>
                    </div>
                </div>
                <div className="location">
                    <p>Location</p>
                    <h4>Nagercoil</h4>
                </div>
            </Paper>
            <Paper className="rentalInfo">
                <h3>Rental Info</h3>
                <div className="propertyName">
                    <p>Property Name</p>
                    <h4>Residential Villa</h4>
                </div>
                <div className="propertyLocation">
                    <p>Property Location</p>
                    <h4>Marthandam</h4>
                </div>
            </Paper>
        </Paper>
    );
};

export default UserProfile;
