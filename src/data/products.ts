import heroDress from "../assets/products/hero-dress.svg";
import colorblockSet from "../assets/products/colorblock-set.svg";
import streetJacket from "../assets/products/street-jacket.svg";
import sunsetCoord from "../assets/products/sunset-coord.svg";
import partyTop from "../assets/products/party-top.svg";
import denimSet from "../assets/products/denim-set.svg";
import loungeSet from "../assets/products/lounge-set.svg";
import statementDress from "../assets/products/statement-dress.svg";

export type ProductCategory = "Dresses" | "Sets" | "Tops" | "Outerwear";

export type Product = {
  name: string;
  category: ProductCategory;
  description: string;
  price: string;
  image: ImageMetadata;
  alt: string;
  badge?: string;
};

export const products: Product[] = [
  {
    name: "Kiki Pop Mini",
    category: "Dresses",
    description: "A bright, easy-moving mini with a fearless silhouette.",
    price: "From ₦18,000",
    image: heroDress,
    alt: "Pink and cobalt Kiki Pop mini dress illustration",
    badge: "NEW DROP",
  },
  {
    name: "Color Clash Co-ord",
    category: "Sets",
    description: "Two pieces, one loud look. Designed for all-day comfort.",
    price: "From ₦24,000",
    image: colorblockSet,
    alt: "Pink and yellow color-block co-ord set illustration",
    badge: "LIMITED",
  },
  {
    name: "Main Character Jacket",
    category: "Outerwear",
    description: "A structured statement layer with room to move.",
    price: "From ₦28,000",
    image: streetJacket,
    alt: "Cobalt statement jacket illustration",
  },
  {
    name: "Sunset Social Set",
    category: "Sets",
    description: "A relaxed two-piece set made for long days and late nights.",
    price: "From ₦22,000",
    image: sunsetCoord,
    alt: "Sunshine yellow and pink social set illustration",
  },
  {
    name: "Electric Party Top",
    category: "Tops",
    description: "A sharp, playful top that turns a simple fit into a moment.",
    price: "From ₦12,000",
    image: partyTop,
    alt: "Hot pink party top illustration",
    badge: "BEST SELLER",
  },
  {
    name: "Denim Daydream Set",
    category: "Sets",
    description: "Easy denim-inspired tailoring with a youthful edge.",
    price: "From ₦26,000",
    image: denimSet,
    alt: "Cobalt denim-inspired set illustration",
  },
  {
    name: "Soft Focus Lounge Set",
    category: "Sets",
    description: "Comfort-first layers that still look put together.",
    price: "From ₦20,000",
    image: loungeSet,
    alt: "Cream and pink lounge set illustration",
  },
  {
    name: "After-Dark Statement Dress",
    category: "Dresses",
    description: "A bold silhouette for dinners, events, and big entrances.",
    price: "From ₦30,000",
    image: statementDress,
    alt: "Black and hot pink statement dress illustration",
  },
];
