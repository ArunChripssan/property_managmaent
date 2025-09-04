import "./RentalComponent.scss";
import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import rentalImage from "../../assets/images/bg-house.jpg";

export const RentalComponent: React.FC = () => {
    const rentLog = [
        { date: "12-02-2025", amount: 5000 },
        { date: "12-03-2025", amount: 5000 },
        { date: "12-03-2025", amount: 5000 },
    ];

    return (
        <Card className="rental-property-card">
            <div className="image-container">
                <img
                    src={rentalImage}
                    alt="Residential Villa"
                    className="rental-property-image"
                />
            </div>
            <CardContent className="rental-property-content">
                <div className="rental-property-main">
                    <div className="rental-property-header">
                        <div className="rental-property-title-section">
                            <div className="rental-property-title-row">
                                <Typography
                                    variant="h2"
                                    className="rental-property-title"
                                >
                                    Residential Villa
                                </Typography>
                                <Chip
                                    label="Premium"
                                    variant="outlined"
                                    className="rental-property-badge"
                                />
                            </div>
                            <Typography className="rental-property-address">
                                265, Beach road, Nagercoil, Kanyakumari
                            </Typography>
                        </div>
                    </div>

                    <div className="rental-property-rent-log">
                        <Typography
                            variant="h6"
                            className="rental-property-rent-log-title"
                        >
                            Recent Rent Log
                        </Typography>
                        <div className="rental-property-rent-log-container">
                            <div className="rental-property-rent-log-entries">
                                {rentLog.map((entry, index) => (
                                    <div
                                        key={index}
                                        className="rental-property-rent-entry"
                                    >
                                        <Typography className="rental-property-rent-date">
                                            {entry.date}
                                        </Typography>
                                        <Typography className="rental-property-rent-amount">
                                            ₹{entry.amount.toLocaleString()}
                                        </Typography>
                                    </div>
                                ))}
                            </div>
                            <Button
                                variant="text"
                                size="small"
                                className="rental-property-history-button"
                            >
                                View Complete History →
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="rental-property-footer">
                    <div>
                        <Typography className="rental-property-price">
                            ₹5,000
                        </Typography>
                        <Typography className="rental-property-price-label">
                            per month
                        </Typography>
                    </div>
                    <Button
                        size="large"
                        variant="contained"
                        className="rental-property-pay-button"
                    >
                        PAY NOW
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
};

export default RentalComponent;
