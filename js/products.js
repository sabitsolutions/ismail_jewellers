/* All designs live here. One line per product. */

/* ==========================================================
   PRODUCTS  (one entry per design)
      id must be unique. Put the photo in the matching folder under images/
      (necklaces, rings, bridal ...), named after the SKU,
      e.g. images/rings/ij-gd-003.webp. Pieces with no photo
      yet show a "Sample image" tag.
      category: "Gold" or "Silver"
      tags: any of Bridal, Rings, Bangles, Daily Wear,
            Necklaces, Earrings, Chains
   ========================================================== */
const PRODUCTS = [
  { id: "IJ-GD-001", name: "Traditional Gold Necklace", category: "Gold", tags: ["Necklaces"], weight: "~18g", image: "images/necklaces/ij-gd-001.webp" },
  { id: "IJ-GD-002", name: "Bridal Temple Necklace Set", category: "Gold", tags: ["Bridal", "Necklaces"], weight: "~45g", image: "images/bridal/ij-gd-002.webp" },
  { id: "IJ-GD-003", name: "Classic Gold Ring", category: "Gold", tags: ["Rings", "Daily Wear"], weight: "~5g", image: "images/rings/ij-gd-003.webp" },
  { id: "IJ-GD-004", name: "Gold Bangles, Pair", category: "Gold", tags: ["Bangles"], weight: "~24g", image: "images/bangles/ij-gd-004.webp" },
  { id: "IJ-GD-005", name: "Jhumka Earrings", category: "Gold", tags: ["Earrings", "Bridal"], weight: "~9g", image: "images/earrings/ij-gd-005.webp" },
  { id: "IJ-GD-006", name: "Daily Wear Gold Chain", category: "Gold", tags: ["Chains", "Daily Wear"], weight: "~12g", image: "images/chains/ij-gd-006.webp" },
  { id: "IJ-SL-001", name: "Silver Anklets, Pair", category: "Silver", tags: ["Daily Wear"], weight: "~60g", image: "images/silver/ij-sl-001.webp" },
  { id: "IJ-SL-002", name: "Silver Chain", category: "Silver", tags: ["Chains", "Daily Wear"], weight: "~25g", image: "images/chains/ij-sl-002.webp" }
];

const CATEGORIES = ["All", "Gold", "Silver", "Bridal", "Rings", "Bangles", "Daily Wear", "Necklaces", "Earrings", "Chains"];
