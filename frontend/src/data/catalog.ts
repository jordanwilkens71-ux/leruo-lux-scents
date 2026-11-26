export interface FragranceProduct {
  id: string;
  name: string;
  category: "HOMME" | "FEMME" | "UNISEX";
  price: number;
  size: "50ml" | "100ml";
  tag: string;
  notes: string;
}

export const FRAGRANCE_CATALOG: FragranceProduct[] = [
  // Curated Trending UAE Additions
  { id: "uae-1", name: "Lattafa Khamrah", category: "UNISEX", price: 699, size: "100ml", tag: "Trending UAE", notes: "Cinnamon, Dates, Praline, Amber & Vanilla" },
  { id: "uae-2", name: "Armaf Club de Nuit Intense Man", category: "HOMME", price: 550, size: "100ml", tag: "Trending UAE", notes: "Smoky Birch, Bergamot, Pineapple & Musk" },
  { id: "uae-3", name: "Khadlaj Cream Velvet", category: "FEMME", price: 450, size: "100ml", tag: "Trending UAE", notes: "Melted Caramel, Vanilla Bean & Soft Tonka" },
  { id: "uae-4", name: "Lattafa Yara Candy", category: "FEMME", price: 500, size: "100ml", tag: "Trending UAE", notes: "Candied Strawberry, Vanilla Syrup & Sandalwood" },

  // Complete Leruo Lux Scents Inventory (100ml & 50ml)
  { id: "ll-1", name: "TOOMFORD", category: "HOMME", price: 400, size: "100ml", tag: "Eau de Parfum", notes: "Rich Leather, Black Orchid & Warm Spice" },
  { id: "ll-2", name: "ARCANA", category: "FEMME", price: 600, size: "100ml", tag: "Eau de Parfum", notes: "Velvet Rose, Saffron & Mysterious Amber" },
  { id: "ll-3", name: "ROSE SEDUCTION", category: "FEMME", price: 500, size: "100ml", tag: "Eau de Parfum", notes: "Damask Rose, Pink Pepper & White Musk" },
  { id: "ll-4", name: "TEMPETE JACQUES YVES", category: "UNISEX", price: 400, size: "100ml", tag: "Eau de Parfum", notes: "Fresh Ginger, Bergamot & Woody Amber" },
  { id: "ll-5", name: "MOUJ ICEAGE", category: "FEMME", price: 500, size: "100ml", tag: "Eau de Parfum", notes: "Crisp Bergamot, White Florals & Cedar" },
  { id: "ll-6", name: "PENDORA PINK", category: "FEMME", price: 600, size: "100ml", tag: "Eau de Parfum", notes: "Lychee, Turkish Rose, Peony & Cashmeran" },
  { id: "ll-7", name: "ECLAT", category: "FEMME", price: 500, size: "100ml", tag: "Eau de Parfum", notes: "Lilac, Peach Blossom, Green Tea & Musk" },
  { id: "ll-8", name: "PURE KONG", category: "HOMME", price: 600, size: "100ml", tag: "Eau de Parfum", notes: "Bold Spices, Roasted Tonka & Dark Woods" },
  { id: "ll-9", name: "DIANA KONG", category: "FEMME", price: 500, size: "100ml", tag: "Eau de Parfum", notes: "Sweet Pear, Jasmine Sambac & Bourbon Vanilla" },
  { id: "ll-10", name: "KONG", category: "HOMME", price: 500, size: "100ml", tag: "Eau de Parfum", notes: "Aromatic Lavender, Cardamom & Cedarwood" },
  { id: "ll-11", name: "ARABIAN ROSE", category: "FEMME", price: 400, size: "100ml", tag: "UAE Parfum", notes: "Taif Rose, Oud Wood & Honeyed Amber" },
  { id: "ll-12", name: "FRENCH PORTRAIT", category: "HOMME", price: 400, size: "100ml", tag: "Eau de Parfum", notes: "Vetiver, Patchouli, Bergamot & Oakmoss" },
  { id: "ll-13", name: "CATCH", category: "UNISEX", price: 350, size: "100ml", tag: "Eau de Parfum", notes: "Citrus Zest, Marine Accord & Driftwood" },
  { id: "ll-14", name: "NOIR BREEZE", category: "FEMME", price: 400, size: "100ml", tag: "Eau de Parfum", notes: "Blackcurrant, Iris, Vanilla & Dark Patchouli" },
  { id: "ll-15", name: "OUD 24HR", category: "HOMME", price: 600, size: "100ml", tag: "UAE Parfum", notes: "Dark Chocolate, Truffle, Oud & Incense" },
  { id: "ll-16", name: "ML EMPR", category: "HOMME", price: 500, size: "100ml", tag: "Eau de Parfum", notes: "Fresh Citrus, Pepper, Ambergris & Musk" },
  { id: "ll-17", name: "TOOL BOX", category: "HOMME", price: 600, size: "100ml", tag: "Eau de Parfum", notes: "Smoky Cedar, Leather, Nutmeg & Vetiver" },
  { id: "ll-18", name: "AVENTOS", category: "HOMME", price: 400, size: "100ml", tag: "Eau de Parfum", notes: "Pineapple, Blackcurrant, Birch & Oakmoss" },
  { id: "ll-19", name: "WHITE OUD", category: "HOMME", price: 350, size: "100ml", tag: "UAE Parfum", notes: "White Musk, Smooth Agarwood & Soft Amber" },
  { id: "ll-20", name: "LADY PRESIDENTE", category: "FEMME", price: 500, size: "100ml", tag: "Eau de Parfum", notes: "Mango, Blood Orange, Lotus & Sandalwood" },
  { id: "ll-21", name: "MOUSUF PINK", category: "FEMME", price: 400, size: "100ml", tag: "UAE Parfum", notes: "Lychee, Guava, Rose & Creamy Caramel" },
  { id: "ll-22", name: "MOUSUF", category: "HOMME", price: 400, size: "100ml", tag: "UAE Parfum", notes: "Plum, Lemon Zest, Oud & Rich Toffee" },
  { id: "ll-23", name: "CHARUTO T.V", category: "HOMME", price: 500, size: "100ml", tag: "UAE Parfum", notes: "Sweet Tobacco Leaf, Vanilla, Cacao & Dried Fruit" },
  { id: "ll-24", name: "YARA LATTAFA (100ml)", category: "FEMME", price: 500, size: "100ml", tag: "UAE Parfum", notes: "Orchid, Heliotrope, Tangerine & Creamy Vanilla" },
  { id: "ll-25", name: "OPHYLIA LEGEND", category: "FEMME", price: 350, size: "100ml", tag: "Eau de Parfum", notes: "Salted Vanilla, Ginger Flower & Ambergris" },
  { id: "ll-26", name: "OUD AL LAYL", category: "HOMME", price: 600, size: "100ml", tag: "UAE Parfum", notes: "Midnight Agarwood, Saffron, Rose & Musk" },
  { id: "ll-27", name: "ASAD LATTAFA", category: "HOMME", price: 500, size: "100ml", tag: "UAE Parfum", notes: "Black Pepper, Tobacco, Coffee, Vanilla & Dry Amber" },
  { id: "ll-28", name: "OPHYLIA VANILLE", category: "FEMME", price: 400, size: "100ml", tag: "Eau de Parfum", notes: "Madagascar Vanilla, Jasmine & Cashmere Wood" },
  { id: "ll-29", name: "DREAM CATCHER", category: "HOMME", price: 350, size: "100ml", tag: "Eau de Parfum", notes: "Grapefruit, Coriander, Cardamom & Tobacco" },
  { id: "ll-30", name: "BERRIES WKND", category: "FEMME", price: 400, size: "100ml", tag: "Eau de Parfum", notes: "Wild Berries, Mandarin, Rose & Musk" },
  { id: "ll-31", name: "BARAKKAT ROUGE 540 R", category: "FEMME", price: 350, size: "100ml", tag: "UAE Parfum", notes: "Saffron, Jasmine, Amberwood & Fir Resin" },
  { id: "ll-32", name: "BARAKKAT ROUGE 540 V", category: "UNISEX", price: 350, size: "100ml", tag: "UAE Parfum", notes: "Bitter Almond, Saffron, Cedar & Ambergris" },
  { id: "ll-33", name: "BARAKKAT AQUA STEL", category: "UNISEX", price: 350, size: "100ml", tag: "UAE Parfum", notes: "Lime, Mint, Blackcurrant & White Musk" },
  { id: "ll-34", name: "RAMZ LATTAFA", category: "HOMME", price: 500, size: "100ml", tag: "UAE Parfum", notes: "Pear, Lavender, Mint, Vanilla & Amber" },
  { id: "ll-35", name: "MILLION", category: "UNISEX", price: 500, size: "100ml", tag: "Eau de Parfum", notes: "Blood Mandarin, Cinnamon, Rose & Leather" },
  { id: "ll-36", name: "AMETHYST LATTAFA", category: "UNISEX", price: 600, size: "100ml", tag: "UAE Parfum", notes: "Turkish Rose, Pink Pepper, Oud & Vanilla" },
  { id: "ll-37", name: "LA VIDA ES BELLA", category: "FEMME", price: 350, size: "100ml", tag: "Eau de Parfum", notes: "Iris, Praline, Patchouli & Orange Blossom" },
  { id: "ll-38", name: "CHARUTO M.T", category: "HOMME", price: 400, size: "100ml", tag: "UAE Parfum", notes: "Spiced Rum, Leather, Tobacco & Tonka" },
  { id: "ll-39", name: "LEGEND", category: "HOMME", price: 350, size: "100ml", tag: "Eau de Parfum", notes: "Lavender, Pineapple, Red Apple & Sandalwood" },
  { id: "ll-40", name: "LEGEND INTENSE", category: "HOMME", price: 350, size: "100ml", tag: "Eau de Parfum", notes: "Cardamom, Pepperwood, Jasmine & Oakmoss" },
  { id: "ll-41", name: "NIGHT OUD", category: "HOMME", price: 350, size: "100ml", tag: "UAE Parfum", notes: "Smoky Oud, Incense, Leather & Spices" },
  { id: "ll-42", name: "GREEN SAPPHIRE", category: "UNISEX", price: 350, size: "100ml", tag: "Eau de Parfum", notes: "Green Apple, Violet Leaf, Cedar & Musk" },
  { id: "ll-43", name: "PENDORA BLUE WAVE", category: "UNISEX", price: 400, size: "100ml", tag: "Eau de Parfum", notes: "Sea Salt, Grapefruit, Sage & Amber" },
  { id: "ll-44", name: "INTENSE OUD", category: "HOMME", price: 350, size: "100ml", tag: "UAE Parfum", notes: "Pure Agarwood, Labdanum & Warm Resin" },
  { id: "ll-45", name: "MIDNIGHT OUD", category: "UNISEX", price: 500, size: "100ml", tag: "UAE Parfum", notes: "Oregano, Pimento, Oud, Leather & Sandalwood" },
  { id: "ll-46", name: "BROWN ORCHID (100ml)", category: "UNISEX", price: 350, size: "100ml", tag: "Eau de Parfum", notes: "Black Truffle, Ylang-Ylang, Dark Chocolate & Oud" },
  { id: "ll-47", name: "VIOLET SAPPHIRE", category: "UNISEX", price: 350, size: "100ml", tag: "Eau de Parfum", notes: "Violet, Raspberry, Cashmere & Oud" },
  { id: "ll-48", name: "DIRHAM WARDI", category: "FEMME", price: 400, size: "100ml", tag: "UAE Parfum", notes: "Rose, Orange Blossom, Pear, Praline & Vanilla" },
  { id: "ll-49", name: "BADEE AL OUD LATTAFA", category: "UNISEX", price: 700, size: "100ml", tag: "UAE Parfum", notes: "Saffron, Nutmeg, Lavender, Oud & Patchouli" },
  { id: "ll-50", name: "ARABIAN OUD", category: "UNISEX", price: 2500, size: "100ml", tag: "Reserve Oud", notes: "Aged Cambodian Oud, Damascus Rose & Royal Saffron" },
  { id: "ll-51", name: "YARA TOUS LATTAFA", category: "UNISEX", price: 500, size: "100ml", tag: "UAE Parfum", notes: "Mango, Coconut, Passionfruit, Jasmine & Musk" },
  { id: "ll-52", name: "KISMET ANGEL", category: "FEMME", price: 600, size: "100ml", tag: "UAE Parfum", notes: "Honey, Cognac, Cinnamon, Tonka & Vanilla" },
  { id: "ll-53", name: "ASDAAF LATTAFA", category: "UNISEX", price: 600, size: "100ml", tag: "UAE Parfum", notes: "Sweet Amber, Oud, Floral Notes & Musk" },
  { id: "ll-54", name: "24C PURE GOLD LATTAFA", category: "UNISEX", price: 300, size: "100ml", tag: "UAE Parfum", notes: "Oud, Cinnamon, Rose, Leather & Vanilla" },
  { id: "ll-55", name: "AL DUR LATTAFA", category: "UNISEX", price: 500, size: "100ml", tag: "UAE Parfum", notes: "Bergamot, Apple, Pineapple, Birch & Musk" },

  // 50ml Travel & Signature Editions
  { id: "ll-56", name: "YARA LATTAFA (50ml)", category: "FEMME", price: 250, size: "50ml", tag: "UAE Parfum", notes: "Orchid, Heliotrope, Tangerine & Creamy Vanilla" },
  { id: "ll-57", name: "NOW", category: "UNISEX", price: 200, size: "50ml", tag: "Eau de Parfum", notes: "Fresh Pineapple, Bergamot, Birch & Amber" },
  { id: "ll-58", name: "SUAVE", category: "HOMME", price: 200, size: "50ml", tag: "Eau de Parfum", notes: "Calabrian Bergamot, Sichuan Pepper & Ambroxan" },
  { id: "ll-59", name: "ZARA MAN", category: "HOMME", price: 200, size: "50ml", tag: "Eau de Parfum", notes: "Warm Spices, Cardamom, Cedar & Vanilla" },
  { id: "ll-60", name: "HEIBAH", category: "FEMME", price: 150, size: "50ml", tag: "UAE Parfum", notes: "Soft Rose, Vanilla Orchid & Sweet Musk" },
  { id: "ll-61", name: "BROWN ORCHID (50ml)", category: "UNISEX", price: 200, size: "50ml", tag: "Eau de Parfum", notes: "Black Truffle, Ylang-Ylang, Dark Chocolate & Oud" },
];
