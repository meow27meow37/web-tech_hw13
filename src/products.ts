export type ProductId = "apple" | "milk" | "bread" | "carrot" | "cheese";

export interface Product {
  id: ProductId;
  name: string;
  price: number;
  unit: string;
  description: string;
}

export const products: Product[] = [
  {
    id: "apple",
    name: "Яблоко",
    price: 120,
    unit: "за 1 кг",
    description: "Сочные красные яблоки из местных садов. Сладкие и хрустящие.",
  },
  {
    id: "milk",
    name: "Молоко",
    price: 95,
    unit: "за 1 л",
    description: "Свежее пастеризованное молоко 3,2% жирности.",
  },
  {
    id: "bread",
    name: "Хлеб",
    price: 40,
    unit: "за буханку",
    description: "Свежеиспечённый пшеничный хлеб с хрустящей корочкой.",
  },
  {
    id: "carrot",
    name: "Морковь",
    price: 55,
    unit: "за 1 кг",
    description: "Сладкая сочная морковь — отлично подходит для салатов и супов.",
  },
  {
    id: "cheese",
    name: "Сыр",
    price: 480,
    unit: "за 1 кг",
    description: "Выдержанный твёрдый сыр с нежным сливочным вкусом.",
  },
];
