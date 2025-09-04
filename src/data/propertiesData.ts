import type Property from "../interface/PropertyTypes";
import house1 from "../assets/images/bg-house.jpg";
import house2 from "../assets/images/bg-house2.jpg";
import house3 from "../assets/images/bg-house3.jpg";
import house4 from "../assets/images/bg-house4.jpg";
import house5 from "../assets/images/bg-house5.jpg";
import house6 from "../assets/images/bg-house6.jpg";

const properties: Property[] = [
    {
        id: "1",
        name: "Residential villa 1",
        address: "254, Nagercoil, Nagercoil 1, kanyakumari",
        rent: "5000",
        images: [
            {
                imgUrl: house1,
                isFeatured: true,
            },
            {
                imgUrl: house2,
            },
            {
                imgUrl: house2,
            },
            {
                imgUrl: house2,
            },
            {
                imgUrl: house2,
            },
        ],
        features: [
            {
                name: "Bathroom",
                quantity: 3,
            },
            {
                name: "Bathtub",
                isAvailable: true,
            },
            {
                name: "Bedroom",
                quantity: 2,
            },
            {
                name: "Parking",
                isAvailable: true,
            },
            {
                name: "Garden",
                isAvailable: true,
            },
        ],
    },
    {
        id: "2",
        name: "Residential villa 2",
        address: "254, Nagercoil, Nagercoil 2, kanyakumari",
        images: [
            {
                imgUrl: house2,
                isFeatured: true,
            },
            {
                imgUrl: house3,
            },
            {
                imgUrl: house3,
            },
            {
                imgUrl: house3,
            },
            {
                imgUrl: house3,
            },
        ],
        rent: "3000",
        features: [
            {
                name: "Bathroom",
                quantity: 1,
            },
            {
                name: "Bathtub",
                isAvailable: false,
            },
            {
                name: "Bedroom",
                quantity: 1,
            },
            {
                name: "Parking",
                isAvailable: false,
            },
            {
                name: "Garden",
                isAvailable: true,
            },
        ],
    },
    {
        id: "3",
        name: "Residential villa 3",
        address: "354, Nagercoil, Nagercoil 3, kanyakumari",
        images: [
            {
                imgUrl: house3,
                isFeatured: true,
            },
            {
                imgUrl: house4,
            },
            {
                imgUrl: house4,
            },
            {
                imgUrl: house4,
            },
            {
                imgUrl: house4,
            },
        ],
        rent: "8000",
        features: [
            {
                name: "Bathroom",
                quantity: 4,
            },
            {
                name: "Bathtub",
                isAvailable: true,
            },
            {
                name: "Bedroom",
                quantity: 4,
            },
            {
                name: "Parking",
                isAvailable: true,
            },
            {
                name: "Garden",
                isAvailable: true,
            },
        ],
    },
    {
        id: "4",
        name: "Residential villa 4",
        address: "454, Chennai, Tamilnadu",
        images: [
            {
                imgUrl: house4,
                isFeatured: true,
            },
            {
                imgUrl: house5,
            },
            {
                imgUrl: house4,
            },
            {
                imgUrl: house1,
            },
        ],
        rent: "16,000",
        features: [
            {
                name: "Bathroom",
                quantity: 4,
            },
            {
                name: "Bathtub",
                isAvailable: true,
            },
            {
                name: "Bedroom",
                quantity: 4,
            },
            {
                name: "Parking",
                isAvailable: true,
            },
            {
                name: "Garden",
                isAvailable: true,
            },
        ],
    },
    {
        id: "5",
        name: "Residential villa 5",
        address: "554, Nagercoil, Nagercoil 5, kanyakumari",
        images: [
            {
                imgUrl: house5,
                isFeatured: true,
            },
            {
                imgUrl: house6,
            },
            {
                imgUrl: house1,
            },
            {
                imgUrl: house2,
            },
            {
                imgUrl: house4,
            },
            {
                imgUrl: house3,
            },
            {
                imgUrl: house5,
            },
            {
                imgUrl: house6,
            },
        ],
        rent: "8000",
        features: [
            {
                name: "Bathroom",
                quantity: 4,
            },
            {
                name: "Bathtub",
                isAvailable: true,
            },
            {
                name: "Bedroom",
                quantity: 4,
            },
            {
                name: "Parking",
                isAvailable: true,
            },
            {
                name: "Garden",
                isAvailable: true,
            },
        ],
    },
    {
        id: "6",
        name: "Residential villa 6",
        address: "24, kaatankulathoor, Chennai 4, Tamilnadu",
        images: [
            {
                imgUrl: house6,
                isFeatured: true,
            },
            {
                imgUrl: house1,
            },
            {
                imgUrl: house2,
            },
            {
                imgUrl: house3,
            },
            {
                imgUrl: house4,
            },
            {
                imgUrl: house5,
            },
            {
                imgUrl: house6,
            },
            {
                imgUrl: house1,
            },
        ],
        rent: "12,000",
        features: [
            {
                name: "Bathroom",
                quantity: 4,
            },
            {
                name: "Bathtub",
                isAvailable: true,
            },
            {
                name: "Bedroom",
                quantity: 4,
            },
            {
                name: "Parking",
                isAvailable: true,
            },
            {
                name: "Garden",
                isAvailable: true,
            },
        ],
    },
];

export default properties;
