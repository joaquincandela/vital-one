import { Product } from "@/types";

export const products: Product[] = [
  {
    id: 1,
    name: "Col\u00e1geno Hidrolizado",
    subtitle: "Con Ar\u00e1ndanos, Vitaminas y Minerales",
    image: "/images/products/colageno.jpeg",
    price: "S/120",
    tag: "M\u00e1s Vendido",
    whatsappLink:
      "https://wa.me/51968255972?text=Hola! Quiero comprar el Col\u00e1geno Hidrolizado Vital One",
    features: [
      "9g de prote\u00edna por servicio",
      "Cart\u00edlago de tibur\u00f3n premium",
      "Vitaminas y minerales esenciales",
      "Sabor ar\u00e1ndano delicioso",
      "450g de contenido neto",
    ],
  },
  {
    id: 2,
    name: "Camu Camu + Magnesio",
    subtitle: "Energ\u00eda y Vitalidad Natural",
    image: "/images/products/camu.jpeg",
    price: "S/120",
    tag: "Nuevo",
    whatsappLink:
      "https://wa.me/51968255972?text=Hola! Quiero comprar Camu Camu + Magnesio",
    features: [
      "Vitamina C natural",
      "Magnesio de alta absorci\u00f3n",
      "Procesado en Alemania",
      "Sabor naranja refrescante",
      "400g de contenido neto",
    ],
  },
];
