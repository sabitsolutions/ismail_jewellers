/* All designs live here. One line per product. */

/* ==========================================================
   PRODUCTS  (one entry per design)
      id must be unique. Put the photo in the matching folder under images/
      (necklaces, rings, bridal ...), named after the SKU,
      e.g. images/rings/ij-gd-003.webp. Pieces with no photo
      yet show a "Sample image" tag.
      purity: "22K", "24K", "18K" for gold; "925" or "999" for silver
      netWeight: weight of the metal in grams (number). Used for the price estimate
      making: "12%" (of metal value) or "₹450/g" (per gram)
      stone: e.g. "None", "With stones"      size: optional      hallmark: optional, e.g. "BIS Hallmark" (only if true)
      sample: true marks example details. DELETE this word for real products.
      category: "Gold" or "Silver"
      tags: any of Bridal, Rings, Bangles, Daily Wear,
            Necklaces, Earrings, Chains
   ========================================================== */
const PRODUCTS = [
  { id: "IJ-GD-001", name: "Traditional Gold Necklace", category: "Gold", tags: ["Necklaces"], weight: "~18g", image: "images/necklaces/ij-gd-001.webp",
    purity: "22K", netWeight: 17.5, making: "12%", stone: "None", sample: true },
  { id: "IJ-GD-002", name: "Bridal Temple Necklace Set", category: "Gold", tags: ["Bridal", "Necklaces"], weight: "~45g", image: "images/bridal/ij-gd-002.webp",
    purity: "22K", netWeight: 43, making: "14%", stone: "With stone work", sample: true },
  { id: "IJ-GD-003", name: "Classic Gold Ring", category: "Gold", tags: ["Rings", "Daily Wear"], weight: "~5g", image: "images/rings/ij-gd-003.webp",
    purity: "22K", netWeight: 4.8, making: "15%", stone: "None", size: "Sizes on request", sample: true },
  { id: "IJ-GD-004", name: "Gold Bangles, Pair", category: "Gold", tags: ["Bangles"], weight: "~24g", image: "images/bangles/ij-gd-004.webp",
    purity: "22K", netWeight: 24, making: "11%", stone: "None", size: "Sizes on request", sample: true },
  { id: "IJ-GD-005", name: "Jhumka Earrings", category: "Gold", tags: ["Earrings", "Bridal"], weight: "~9g", image: "images/earrings/ij-gd-005.webp",
    purity: "22K", netWeight: 8.5, making: "15%", stone: "With stones", sample: true },
  { id: "IJ-GD-006", name: "Daily Wear Gold Chain", category: "Gold", tags: ["Chains", "Daily Wear"], weight: "~12g", image: "images/chains/ij-gd-006.webp",
    purity: "22K", netWeight: 12, making: "8%", stone: "None", sample: true },
  { id: "IJ-SL-001", name: "Silver Anklets, Pair", category: "Silver", tags: ["Daily Wear"], weight: "~60g", image: "images/silver/ij-sl-001.webp",
    purity: "925", netWeight: 60, making: "₹15/g", stone: "None", sample: true },
  { id: "IJ-SL-002", name: "Silver Chain", category: "Silver", tags: ["Chains", "Daily Wear"], weight: "~25g", image: "images/chains/ij-sl-002.webp",
    purity: "925", netWeight: 25, making: "10%", stone: "None", sample: true }
];

const CATEGORIES = ["All", "Gold", "Silver", "Bridal", "Rings", "Bangles", "Daily Wear", "Necklaces", "Earrings", "Chains"];
