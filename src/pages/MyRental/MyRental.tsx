import './MyRental.scss';

import React from "react";

import Paper from "@mui/material/Paper";

const MyRental: React.FC = () => {
    return (
        <Paper className="myRentalSec">
            <div className="leftSec">
                <img src="src/assets/images/bg-house.jpg" alt="" />
            </div>
            <div className="righttSec">
                <h1>Residential villa</h1>
            </div>
        </Paper>
    );
};

export default MyRental;
