import React from "react";
import "./FilterBar.scss";

import Radio from "@mui/material/Radio";
import Divider from "@mui/material/Divider";
import Checkbox from "@mui/material/Checkbox";
import Accordion from "@mui/material/Accordion";
import Typography from "@mui/material/Typography";
import RadioGroup from "@mui/material/RadioGroup";
import FormControl from "@mui/material/FormControl";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import FormControlLabel from "@mui/material/FormControlLabel";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";

const FilterBar: React.FC = () => {
    return (
        <div className="filterWrapper">
            <div className="title">
                <Typography variant="h5">Filter By</Typography>
                <Typography className="clrBtn">Clear all</Typography>
            </div>
            <Divider />
            <Accordion defaultExpanded>
                <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="panel1-content"
                    id="panel1-header"
                >
                    <Typography component="span">Property Type</Typography>
                </AccordionSummary>
                <AccordionDetails sx={{pt: 0}}>
                    <div className="propertyType">
                        <FormControlLabel
                            control={<Checkbox />}
                            label="Flats"
                            color="success"
                        />
                        <FormControlLabel
                            control={<Checkbox />}
                            label="Shops"
                        />
                        <FormControlLabel
                            control={<Checkbox />}
                            label="Farms"
                        />
                    </div>
                </AccordionDetails>
            </Accordion>
            <Accordion defaultExpanded>
                <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="panel1-content"
                    id="panel1-header"
                >
                    <Typography component="span">Price Range</Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ pt: 0 }}>
                    <FormControl>
                        <RadioGroup className="propertyType">
                            <FormControlLabel
                                control={<Radio />}
                                label="Less than 5000₹"
                                color="success"
                            />
                            <FormControlLabel
                                control={<Radio />}
                                label="5000₹ - 10000₹"
                            />
                            <FormControlLabel
                                control={<Radio />}
                                label="Greater than 10000₹"
                            />
                        </RadioGroup>
                    </FormControl>
                </AccordionDetails>
            </Accordion>
            <Accordion defaultExpanded>
                <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="panel1-content"
                    id="panel1-header"
                >
                    <Typography component="span">Amenities</Typography>
                </AccordionSummary>
                <AccordionDetails sx={{pt: 0}}>
                    <div className="amenities">
                        <FormControlLabel
                            control={<Checkbox />}
                            label="Parking"
                            color="success"
                        />
                        <FormControlLabel
                            control={<Checkbox />}
                            label="Garden"
                        />
                        <FormControlLabel
                            control={<Checkbox />}
                            label="Gym"
                        />
                    </div>
                </AccordionDetails>
            </Accordion>
        </div>
    );
};

export default FilterBar;
