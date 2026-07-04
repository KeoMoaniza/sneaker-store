export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  badge?: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Nike Air Max",
    category: "Nike",
    price: 129,
    image: "/images/nike-air-max.svg",
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Adidas Samba",
    category: "Adidas",
    price: 95,
    image: "/images/adidas-samba.svg",
    badge: "New Drop",
  },
  {
    id: 3,
    name: "New Balance 550",
    category: "New Balance",
    price: 110,
    image: "/images/new-balance-550.svg",
    badge: "Urban Pick",
  },
  {
    id: 4,
    name: "Nike Dunk Low",
    category: "Nike",
    price: 118,
    image: "/images/nike-dunk.svg",
    badge: "Limited",
  },
  {
    id: 5,
    name: "Adidas Forum",
    category: "Adidas",
    price: 102,
    image: "/images/adidas-forum.svg",
    badge: "Classic",
  },
  {
    id: 6,
    name: "New Balance 9060",
    category: "New Balance",
    price: 140,
    image: "/images/new-balance-9060.svg",
    badge: "Trending",
  },
];
