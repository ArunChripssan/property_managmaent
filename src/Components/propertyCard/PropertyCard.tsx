import "./PropertyCard.scss";
import React from "react";
import type Property from "../../interface/PropertyTypes";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Card from "@mui/material/Card";

interface cardProps {
    property: Property;
    handleClick?: (property: Property) => void;
}

const PropertyCard: React.FC<cardProps> = ({ property, handleClick }) => {
    const handleClicks = () => {
        if (handleClick) {
            handleClick(property);
        }
    };
    const featuredImg = property.images.find(
        (image) => image.isFeatured
    )?.imgUrl;

    return (
        <Card
            className="propertyCard animate-fade-in animate-delay-200 hover:shadow-lg"
            onClick={handleClicks}
        >
            <div className="propertyImg">
                <img src={featuredImg} alt="" />
            </div>
            <div className="propertyDetails">
                <h3 className="propertyTitle">{property.name}</h3>
                <div className="propertyLocation">
                    {/* <img src="src/assets/images/icons/location.png" alt="" /> */}
                    <p className="address">{property.address}</p>
                </div>
                <Divider />
                <div className="property-rent">
                    <h2 className="rent-amount">₹{property.rent}</h2>
                    <p>/month</p>
                </div>
                {/* <div className="amenities">
                    {property.features.map((feature, i) => {
                        if (feature.name && feature.name == "Bedroom") {
                            return (
                                <span className="amenities__pill" key={i}>
                                    <Typography className="amenities__title">
                                        {feature.quantity} Bed
                                    </Typography>
                                </span>
                            );
                        } else if (feature.name && feature.name == "Bathroom") {
                            return (
                                <span className="amenities__pill" key={i}>
                                    <Typography className="amenities__title">
                                        {feature.quantity} Bath
                                    </Typography>
                                </span>
                            );
                        } else if (
                            feature.name &&
                            feature.name == "Parking" &&
                            feature.isAvailable == true
                        ) {
                            return (
                                <span className="amenities__pill" key={i}>
                                    <Typography className="amenities__title">
                                        Parking
                                    </Typography>
                                </span>
                            );
                        } else if (
                            feature.name &&
                            feature.name == "Garden" &&
                            feature.isAvailable == true
                        ) {
                            return (
                                <span className="amenities__pill" key={i}>
                                    <Typography className="amenities__title">
                                        Garden
                                    </Typography>
                                </span>
                            );
                        }
                    })}
                </div> */}
            </div>
        </Card>
    );
};

export default PropertyCard;
