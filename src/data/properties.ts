export type PropertyType = "Buy" | "Rent";

export interface Property {
  title: string;
  location: string;
  price: string;
  type: PropertyType;
  beds: number;
  baths: number;
  img: string;
}

export const propertiesData: Property[] = [
  {
    title: "Solstice Cliff Villa",
    location: "Malibu, California",
    price: "$4,850,000",
    type: "Buy",
    beds: 5,
    baths: 6,
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Villa Aurelia",
    location: "Amalfi Coast, Italy",
    price: "$18,500 / mo",
    type: "Rent",
    beds: 4,
    baths: 4,
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Cedar Horizon House",
    location: "Big Sur, California",
    price: "$3,490,000",
    type: "Buy",
    beds: 4,
    baths: 5,
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
  },
];
