export type Tea = {
  id: string;
  name: string;
  category: string;
  grams: number;
  price: number;
  note: string;
};

export const teas: Tea[] = [
  { id: "golden", name: "Golden Black Tea", category: "Black", grams: 400, price: 1450, note: "Bold and malty with a hint of honey" },
  { id: "pekoe", name: "Highland Pekoe", category: "Black", grams: 200, price: 1150, note: "Long leaves with a bright, brisk finish" },
  { id: "cinnamon", name: "Ceylon Cinnamon", category: "Black", grams: 100, price: 850, note: "Full-bodied tea with a warm spice finish" },
  { id: "orange", name: "Orange Black Tea", category: "Black", grams: 100, price: 950, note: "Sweet orange peel and a rich malt base" },
  { id: "green", name: "Ceylon Green", category: "Green", grams: 100, price: 900, note: "Fresh grass and a light, clean finish" },
  { id: "jasmine", name: "Jasmine Green", category: "Green", grams: 100, price: 1050, note: "Soft jasmine over delicate green tea" },
  { id: "mint", name: "Mint Green", category: "Green", grams: 100, price: 880, note: "Cool mint and a mellow green base" },
  { id: "lemon", name: "Lemon Green", category: "Green", grams: 100, price: 920, note: "Bright lemon zest with a gentle tang" },
  { id: "silver", name: "Silver Tips", category: "White", grams: 50, price: 2600, note: "Silky and delicate with a subtle sweetness" },
  { id: "rose", name: "Rose White Tea", category: "White", grams: 50, price: 1950, note: "Fragrant rose petals and a light honey finish" },
  { id: "hibiscus", name: "Hibiscus Infusion", category: "Herbal", grams: 75, price: 780, note: "Ruby red with a tart berry flavour" },
  { id: "chamomile", name: "Chamomile Flowers", category: "Herbal", grams: 50, price: 830, note: "Mild apple notes and a floral aroma" },
];

const format = new Intl.NumberFormat("en-LK");
export const money = (value: number) => "LKR " + format.format(value);
export type Line = Tea & { quantity: number };
export const total = (lines: Line[]) => lines.reduce((sum, line) => sum + line.quantity * line.price, 0);
export type Receipt = {
  reference: string;
  date: string;
  name: string;
  phone: string;
  address: string;
  note: string;
  lines: Line[];
};
export const receiptKey = "sigma.receipt.v1";
