export type Listing = {
  id: string;
  name: string;
  image: string;
  tokenStandard: "ERC721" | "ERC1155" | "ERC20";
  listingType: "Softcap" | "Hardcap";
  price: string;
  pricePerTicket: string;
  ticketSold: number;
  ticketAmount: number;
  endsIn: string;
  featured?: boolean;
};

const listingSeed: Listing[] = [
  {
    id: "raflux-iphone-air",
    name: "iPhone Air",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80",
    tokenStandard: "ERC721",
    listingType: "Hardcap",
    price: "$999",
    pricePerTicket: "$0.999",
    ticketSold: 156,
    ticketAmount: 1000,
    endsIn: "14d 08h",
    featured: true,
  },
  {
    id: "raflux-apple-watch",
    name: "Apple Watch Series 11",
    image:
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=1200&q=80",
    tokenStandard: "ERC721",
    listingType: "Hardcap",
    price: "$429",
    pricePerTicket: "$0.429",
    ticketSold: 60,
    ticketAmount: 1000,
    endsIn: "14d 08h",
  },
  {
    id: "raflux-cryptoinsight",
    name: "CryptoInsight AI",
    image:
      "https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&w=1200&q=80",
    tokenStandard: "ERC721",
    listingType: "Hardcap",
    price: "$66",
    pricePerTicket: "$0.66",
    ticketSold: 0,
    ticketAmount: 100,
    endsIn: "17d 21h",
  },
  {
    id: "raflux-pioneer-badge",
    name: "Pioneer Badge",
    image:
      "https://images.unsplash.com/photo-1642104704074-907c0698cbd9?auto=format&fit=crop&w=1200&q=80",
    tokenStandard: "ERC721",
    listingType: "Softcap",
    price: "$8",
    pricePerTicket: "$0.50",
    ticketSold: 0,
    ticketAmount: 16,
    endsIn: "21d 10h",
  },
  {
    id: "raflux-usdc",
    name: "9 USD Coin (USDC)",
    image:
      "https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=1200&q=80",
    tokenStandard: "ERC20",
    listingType: "Hardcap",
    price: "$10",
    pricePerTicket: "$0.10",
    ticketSold: 40,
    ticketAmount: 100,
    endsIn: "11d 20h",
  },
  {
    id: "raflux-primitives",
    name: "Primitives - Magical Nature",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80",
    tokenStandard: "ERC1155",
    listingType: "Softcap",
    price: "$2",
    pricePerTicket: "$0.50",
    ticketSold: 0,
    ticketAmount: 4,
    endsIn: "03d 05h",
  },
];

export function getHomepageListings(): Listing[] {
  return listingSeed;
}
