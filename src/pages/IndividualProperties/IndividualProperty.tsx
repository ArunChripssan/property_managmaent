import "./IndividualProperty.scss";
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import properties from "../../data/propertiesData";

import previousPg from "../../assets/images/icons/back-btn.png";

import locIcon from "../../assets/images/icons/location.png";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Paper from "@mui/material/Paper";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

const IndividualProperty: React.FC = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    const property = properties.find((property) => property.id === id);
    const images = property?.images;
    const reArrangedImg = [
        ...(images
            ?.filter((image) => image.isFeatured)
            .map((img) => img.imgUrl) || []),
        ...(images
            ?.filter((image) => !image.isFeatured)
            .map((img) => img.imgUrl) || []),
    ];
    const subImages = reArrangedImg.slice(1, 5);

    const [mainImg, setMainImg] = useState(reArrangedImg[0]);

    return (
        <div className="individualProperty">
            <div className="previousPageSec">
                <button
                    className="previousPageContainer"
                    onClick={() => navigate(-1)}
                >
                    <img src={previousPg} alt="" />
                    <span className="">Back to properties</span>
                </button>
            </div>
            <div className="propertyDetails">
                <div className="propertyTitle">
                    <h1>{property?.name}</h1>
                    <div className="location">
                        <img src={locIcon} alt="" />
                        <p>{property?.address}</p>
                    </div>
                </div>
                <div className="gallery">
                    <div className="mainImg">
                        <img src={mainImg} alt="" />
                    </div>
                    <div className="subImages">
                        {subImages.map((subImg, i) => {
                            return (
                                <div
                                    key={i}
                                    className="subImage"
                                    onClick={() => setMainImg(subImg)}
                                >
                                    <img src={subImg} alt="" />
                                </div>
                            );
                        })}
                        {subImages.length > 4 ? (
                            <div className="seeMore">
                                <button>{reArrangedImg.length - 4}+</button>
                            </div>
                        ) : (
                            ""
                        )}
                    </div>
                </div>
                <div className="description">
                    <div className="description__left">
                        <div className="rent">
                            <h2>₹{property?.rent} /month</h2>
                        </div>
                        <div className="propertySummary">
                            <h4>Description</h4>
                            <p>
                                Lorem, ipsum dolor sit amet consectetur
                                adipisicing elit. Asperiores sit unde animi
                                possimus, delectus labore harum, reiciendis
                                laborum in illo iste itaque eveniet. Iste dolore
                                reiciendis quidem non nesciunt maiores.Lorem,
                                ipsum dolor sit amet consectetur adipisicing
                                elit. Asperiores sit unde animi possimus,
                                delectus labore harum, reiciendis laborum in
                                illo iste itaque eveniet. Iste dolore reiciendis
                                quidem non nesciunt maiores.
                            </p>
                        </div>
                        <div className="features">
                            <Accordion
                                defaultExpanded
                                sx={{ backgroundColor: "rgb(239, 239, 239)" }}
                            >
                                <AccordionSummary
                                    expandIcon={<ArrowDropDownIcon />}
                                    aria-controls="panel2-content"
                                    id="panel2-header"
                                >
                                    <h4>Property Features</h4>
                                </AccordionSummary>
                                <AccordionDetails className="accordionDetails">
                                    {property?.features.map((feature) => {
                                        if (
                                            feature.isAvailable &&
                                            feature.isAvailable == true
                                        ) {
                                            return <p>{feature.name}: Yes</p>;
                                        } else {
                                            return (
                                                <p>
                                                    {feature.name}:{" "}
                                                    {feature.quantity}
                                                </p>
                                            );
                                        }
                                    })}
                                </AccordionDetails>
                            </Accordion>
                        </div>
                        <div className="relatedProperties"></div>
                    </div>
                    <Paper className="description__right">
                        <div className="enquiry"></div>
                        <div className="ownerInfo">
                            <h4>Rent this property</h4>
                            <h5>Owner Info</h5>
                        </div>
                    </Paper>
                </div>
            </div>
        </div>
    );
};

export default IndividualProperty;
