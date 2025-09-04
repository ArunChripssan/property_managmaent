import "./Properties.scss";
import React from "react";

import properties from "../../data/propertiesData";
import FilterBar from "../../Components/FilterBar/FilterBar";
import PropertyCard from "../../Components/propertyCard/PropertyCard";
import type Property from "../../interface/PropertyTypes";
import { useNavigate } from "react-router-dom";
import RentalComponent from "../../Components/RentalComponent/RentalComponent";

const Properties: React.FC = () => {
    const navigate = useNavigate();

    const handlePropertyCardClick = (property: Property) => {
        navigate(`/property/${property.id}`);
    };

    return (
        <div className="propertiesSec">
            <FilterBar />
            <div className="propertyCardSec">
                <div className="myRental">
                    <h3>My rentals</h3>
                    <p>Manage your rental property portfolio</p>
                    <RentalComponent />
                </div>
                <h4 className="properties-title">Properties</h4>
                <div className="cardSec">
                    {properties.map((property: Property) => {
                        return (
                            <PropertyCard
                                key={property.id}
                                handleClick={handlePropertyCardClick}
                                property={property}
                            />
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Properties;
