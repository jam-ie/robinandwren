export type Design = {
  name: string;
  image?: string;
};

export type BundleRule = {
  qty: number;
  price: number;   // cents
  label: string;   // e.g. "any 6 for $25"
};

export type CatalogProduct = {
  id: string;
  category: "book" | "prints" | "cards" | "tea-towels" | "ornaments-garland" | "gift-tags-stickers";
  title: string;
  subtitle: string;        // format/size, e.g. "5×7 art print"
  description: string;
  unitPrice: number;       // cents
  unitLabel: string;       // "each", "per set of 8", etc.
  bundleRules?: BundleRule[];
  designs?: Design[];
  image?: string;          // primary image for single-image products / product card
};

export const shippingRates = {
  paperOnly: { price: 500, label: "$5" },
  withHeavy: { price: 800, label: "$8" },
  note: "Flat rate shipping — $5 for paper orders; $8 if order includes a book or tea towel.",
};

const catalog: CatalogProduct[] = [
  {
    id: "book",
    category: "book",
    title: "Christmas in the Forest",
    subtitle: "Hardcover, 8.5×11″, 28 pages",
    description:
      "A hand-illustrated watercolor children's book by Kathy Chandler. Step into a snow-dusted world of wonder — a magical Christmas Eve story for ages 3 and up. High-quality hardcover printing preserves every soft watercolor detail.",
    unitPrice: 2500,
    unitLabel: "each",
    image: "/images/Christmas in the Forest_revised-1_page-0001.webp",
  },

  {
    id: "prints",
    category: "prints",
    title: "5×7 Art Prints",
    subtitle: "5×7 art print on archival paper",
    description:
      "Hand-painted watercolors reproduced on archival paper. Each print captures the warmth and detail of Kathy's original paintings.",
    unitPrice: 1500,
    unitLabel: "each",
    bundleRules: [{ qty: 2, price: 2500, label: "any 2 for $25" }],
    designs: [
      { name: "Bunny with Wreath",  image: "/images/artwork/bunny with wreath_1.webp" },
      { name: "Baguette Bear",      image: "/images/artwork/faves/baguette-bear.webp" },
      { name: "Bunny with Cello",   image: "/images/artwork/faves/bunny-with-cello.webp" },
      { name: "Bear in a Boat",     image: "/images/artwork/bear-in-boat-0001.webp" },
      { name: "Princess Bear",      image: "/images/artwork/birthday princess bear.webp" },
    ],
  },

  {
    id: "cards",
    category: "cards",
    title: "Christmas Cards",
    subtitle: "5×7 greeting card, blank inside",
    description:
      "Watercolor Christmas cards printed on quality card stock. Blank inside, ready for your message. Buy a mix of designs.",
    unitPrice: 500,
    unitLabel: "each",
    bundleRules: [{ qty: 6, price: 2500, label: "any 6 for $25" }],
    designs: [
      { name: "Bluebird Nest",                    image: "/images/artwork/bluebird-nest.webp" },
      { name: "Christmas Fox & Bunny",             image: "/images/artwork/christmas-fox-and-bunny.webp" },
      { name: "Fox Ice Skating",                   image: "/images/artwork/fox-ice-skating.webp" },
      { name: "Bunnies Decorating the Tree",       image: "/images/artwork/christmas bunnies decorating tree.webp" },
      { name: "Christmas Bird",                    image: "/images/artwork/christmas bird with ornaments.webp" },
      { name: "Santa Bear with Tree",              image: "/images/artwork/christmas bear with tree.webp" },
      { name: "Christmas Tea",                     image: "/images/artwork/faves/christmas tea.webp" },
      { name: "Christmas Wreath with Blue Ribbon", image: "/images/artwork/christmas wreath with ribbon.webp" },
      { name: "Christmas Wreath with Berries",     image: "/images/artwork/Christmas Winter Wreath_1.webp" },
      { name: "Christmas Goose" },
      { name: "Snowman" },
    ],
  },

  {
    id: "tea-towels",
    category: "tea-towels",
    title: "Tea Towels",
    subtitle: "Flour sack cotton tea towel",
    description:
      "Heirloom-quality flour sack tea towels printed with Kathy's watercolor designs. Beautiful in the kitchen and makes a lovely gift.",
    unitPrice: 2500,
    unitLabel: "each",
    designs: [
      { name: "Bluebird Nest",                  image: "/images/artwork/bluebird-nest.webp" },
      { name: "Blue & White Teapot",             image: "/images/artwork/Blue and White Teapot with bird.webp" },
      { name: "Christmas Fox & Bunny",           image: "/images/artwork/christmas-fox-and-bunny.webp" },
      { name: "Bunnies Decorating the Tree",     image: "/images/artwork/christmas bunnies decorating tree.webp" },
      { name: "Santa Bear with Tree",            image: "/images/artwork/christmas bear with tree.webp" },
      { name: "Christmas Wreath with Berries",   image: "/images/artwork/Christmas Winter Wreath_1.webp" },
      { name: "Christmas Goose" },
    ],
  },

  {
    id: "ornaments",
    category: "ornaments-garland",
    title: "Paper Ornaments",
    subtitle: "Printed paper ornament",
    description:
      "Charming hand-painted paper ornaments. Hang them on the tree, tie them to a gift, or display them on a mantle.",
    unitPrice: 1000,
    unitLabel: "each",
    bundleRules: [{ qty: 3, price: 2500, label: "any 3 for $25" }],
    designs: [
      { name: "Fox with Basket",      image: "/images/artwork/tgiving fox with basket.webp" },
      { name: "Fox Ice Skating",       image: "/images/artwork/fox-ice-skating.webp" },
      { name: "Santa Bear with Tree",  image: "/images/artwork/christmas bear with tree.webp" },
      { name: "Hedgehog Wreaths" },
      { name: "Christmas Goose" },
      { name: "Holiday Goose" },
      { name: "Blue Stocking" },
      { name: "Holly Stocking" },
    ],
  },

  {
    id: "garland",
    category: "ornaments-garland",
    title: "Paper Garland",
    subtitle: "Printed paper garland",
    description:
      "A whimsical watercolor paper garland to drape across the mantle, doorway, or staircase. Each strand is hand-printed in Vermont.",
    unitPrice: 3000,
    unitLabel: "each",
    image: "/images/artwork/christmas wreath with ribbon.webp",
  },

  {
    id: "gift-tags",
    category: "gift-tags-stickers",
    title: "Gift Tags",
    subtitle: "Set of 8 assorted designs",
    description:
      "A set of 8 assorted watercolor gift tags — Berry Sprig, Little Pine, Holiday Goose, Tall Pine, Bough with Blue Bow, Holly Stocking, Blue Stocking, and Rose Wreath. The finishing touch for any wrapped gift.",
    unitPrice: 1200,
    unitLabel: "per set of 8",
  },

  {
    id: "sticker-sheet",
    category: "gift-tags-stickers",
    title: "Sticker Sheet",
    subtitle: "4×6″ matte vinyl, 5 designs",
    description:
      "A 4×6 inch matte vinyl sticker sheet with 5 of Kathy's most-loved watercolor designs. Great for cards, notebooks, laptops, and gifts.",
    unitPrice: 800,
    unitLabel: "each",
  },
];

export default catalog;
