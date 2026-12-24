export type Tea = {
  id: string;
  name: string;
  category: string;
  estimated?: boolean;
  price: number;
  note: string;
} & ({ grams: number } | { bags: number });

export const packSize = (tea: Tea) => "bags" in tea ? `${tea.bags} tea bags` : tea.grams === 1000 ? "1 kg" : `${tea.grams} g`;

export const teas: Tea[] = [
  { id: "bp1", name: "Golden Black Tea BP1", category: "BP1", grams: 50, price: 140, note: "A bold, malty black tea." },
  { id: "sinharaja", name: "Sinharaja BOPF", category: "BOPF", grams: 400, price: 1080, note: "Sigma Golden Black Tea from Sinharaja." },
  { id: "highgrown", name: "Highgrown BOPF", category: "BOPF", grams: 400, price: 1200, note: "High-grown black tea from Thalawakale." },
  { id: "welfare", name: "Welfare Pack", category: "Tea bags", bags: 100, price: 760, estimated: true, note: "Confirm the final pack price on WhatsApp." },
];

type Pack = Tea & { productId: string };
// Keep existing basket IDs for the original sizes.
export const packs = teas.flatMap((tea): Pack[] => {
  const productId = tea.id;
  if ("bags" in tea) return [{ ...tea, productId }];
  return [50, 100, 200, 400, 1000].map(grams => grams === tea.grams
    ? { ...tea, productId }
    : { ...tea, productId, id: productId + "-" + grams, grams,
        price: Math.round(tea.price * grams / tea.grams), estimated: true });
});

const format = new Intl.NumberFormat("en-LK");
export const money = (value: number) => "LKR " + format.format(value);
export type Line = Pack & { quantity: number };
export const total = (lines: Line[]) => lines.reduce((sum, line) => sum + line.quantity * line.price, 0);
