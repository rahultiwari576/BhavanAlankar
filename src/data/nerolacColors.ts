
// Official Nerolac Color Palette Data
// Hex codes are approximations for screen display purposes only.
// In the UI, only Name and Code will be shown.

export interface NerolacColor {
  name: string;
  code: string;
  hex: string;
  category: string;
}

export const nerolacColors: Record<string, NerolacColor[]> = {
  "Whites": [
    { name: "Ultra White", code: "2986", hex: "#FFFFFF", category: "Whites" },
    { name: "Pearl White", code: "2990", hex: "#F3F4F6", category: "Whites" },
    { name: "Ivory", code: "2705", hex: "#FFFDD0", category: "Whites" },
    { name: "Snow White", code: "2991", hex: "#FFFAFA", category: "Whites" },
    { name: "Off White", code: "2699", hex: "#FAF0E6", category: "Whites" },
    { name: "Cotton Wool", code: "2985", hex: "#FBFBF9", category: "Whites" },
    { name: "Milky Way", code: "2988", hex: "#F0F8FF", category: "Whites" },
    { name: "Creamy Delight", code: "2700", hex: "#FEFBEA", category: "Whites" },
    { name: "Antique White", code: "2710", hex: "#FAEBD7", category: "Whites" }
  ],
  "Reds & Pinks": [
    { name: "Wild Rose", code: "2168", hex: "#CE768D", category: "Reds & Pinks" },
    { name: "Coralline", code: "2153", hex: "#F88379", category: "Reds & Pinks" },
    { name: "Deep Pink", code: "2201", hex: "#FF1493", category: "Reds & Pinks" },
    { name: "Geranium", code: "2122", hex: "#E62020", category: "Reds & Pinks" },
    { name: "Kokam Red", code: "4081", hex: "#A52A2A", category: "Reds & Pinks" },
    { name: "Manish Malhotra Red", code: "4112", hex: "#DC143C", category: "Reds & Pinks" },
    { name: "Crimson Depth", code: "2190", hex: "#990000", category: "Reds & Pinks" },
    { name: "Poppy Spirit", code: "2135", hex: "#E34234", category: "Reds & Pinks" },
    { name: "Cherry Crush", code: "2180", hex: "#D2042D", category: "Reds & Pinks" }
  ],
  "Oranges": [
    { name: "Simply Sunset", code: "2096", hex: "#FD5E53", category: "Oranges" },
    { name: "Sunny Orange", code: "2065", hex: "#FFB347", category: "Oranges" },
    { name: "Nasturtium", code: "2050", hex: "#E34234", category: "Oranges" },
    { name: "Autumn Leaf", code: "2068", hex: "#C45508", category: "Oranges" },
    { name: "Mango", code: "2043", hex: "#FDBE02", category: "Oranges" },
    { name: "Tangerine", code: "2055", hex: "#F28500", category: "Oranges" },
    { name: "Apricot", code: "2080", hex: "#FBCEB1", category: "Oranges" },
    { name: "Coral Beach", code: "2090", hex: "#FF7F50", category: "Oranges" }
  ],
  "Yellows": [
    { name: "Sunlight", code: "2006", hex: "#FFD700", category: "Yellows" },
    { name: "Lemonade", code: "2010", hex: "#FFFFE0", category: "Yellows" },
    { name: "Gold Cup", code: "2029", hex: "#E6BE8A", category: "Yellows" },
    { name: "Morning Glory", code: "2001", hex: "#FDEEF4", category: "Yellows" },
    { name: "Tulip Yellow", code: "2020", hex: "#FFEC13", category: "Yellows" },
    { name: "Daffodil", code: "2015", hex: "#FFFF31", category: "Yellows" },
    { name: "Banana Cream", code: "2005", hex: "#FFFDD0", category: "Yellows" },
    { name: "Mellow Sun", code: "2035", hex: "#F8DE7E", category: "Yellows" }
  ],
  "Greens": [
    { name: "Wild Fern", code: "2535", hex: "#4C9A2A", category: "Greens" },
    { name: "Spring Time", code: "2482", hex: "#00FF7F", category: "Greens" },
    { name: "Pista", code: "2450", hex: "#93C572", category: "Greens" },
    { name: "Sea Surf", code: "2498", hex: "#2E8B57", category: "Greens" },
    { name: "Green Glory", code: "2506", hex: "#008000", category: "Greens" },
    { name: "Olive", code: "2544", hex: "#808000", category: "Greens" },
    { name: "Emerald", code: "2510", hex: "#50C878", category: "Greens" },
    { name: "Mint Breeze", code: "2460", hex: "#98FF98", category: "Greens" },
    { name: "Forest Haze", code: "2550", hex: "#228B22", category: "Greens" }
  ],
  "Blues": [
    { name: "Sky Blue", code: "2400", hex: "#87CEEB", category: "Blues" },
    { name: "Turquoise Blue", code: "2426", hex: "#00FFEF", category: "Blues" },
    { name: "Phirozi", code: "2380", hex: "#40E0D0", category: "Blues" },
    { name: "Deep Sea", code: "2355", hex: "#00008B", category: "Blues" },
    { name: "Smoke Blue", code: "2408", hex: "#ADD8E6", category: "Blues" },
    { name: "Ink Blue", code: "2360", hex: "#0000FF", category: "Blues" },
    { name: "Ocean Blue", code: "2390", hex: "#0077BE", category: "Blues" },
    { name: "Azure", code: "2410", hex: "#007FFF", category: "Blues" },
    { name: "Midnight Sky", code: "2350", hex: "#191970", category: "Blues" }
  ],
  "Violets": [
    { name: "Wild Lilac", code: "2259", hex: "#D8BFD8", category: "Violets" },
    { name: "Mauve", code: "2275", hex: "#E0B0FF", category: "Violets" },
    { name: "Purple Heart", code: "2290", hex: "#800080", category: "Violets" },
    { name: "Lavender", code: "2265", hex: "#E6E6FA", category: "Violets" },
    { name: "Royal Robe", code: "4198", hex: "#7B68EE", category: "Violets" },
    { name: "Orchid", code: "2280", hex: "#DA70D6", category: "Violets" },
    { name: "Plum Perfect", code: "2300", hex: "#DDA0DD", category: "Violets" },
    { name: "Lilac Mist", code: "2260", hex: "#C8A2C8", category: "Violets" }
  ],
  "Browns & Beiges": [
    { name: "Fawn Beige", code: "2777", hex: "#F5F5DC", category: "Browns & Beiges" },
    { name: "Chocolate", code: "2828", hex: "#D2691E", category: "Browns & Beiges" },
    { name: "Golden Brown", code: "2815", hex: "#996515", category: "Browns & Beiges" },
    { name: "Sand Stone", code: "2753", hex: "#786D5F", category: "Browns & Beiges" },
    { name: "Muddy Waters", code: "2840", hex: "#B8860B", category: "Browns & Beiges" },
    { name: "Coffee Bean", code: "2830", hex: "#6F4E37", category: "Browns & Beiges" },
    { name: "Mocha", code: "2800", hex: "#967969", category: "Browns & Beiges" },
    { name: "Latte", code: "2780", hex: "#C5A582", category: "Browns & Beiges" }
  ],
  "Greys": [
    { name: "Silver Grey", code: "2905", hex: "#C0C0C0", category: "Greys" },
    { name: "Smoke Grey", code: "2918", hex: "#708090", category: "Greys" },
    { name: "Charcoal", code: "2930", hex: "#36454F", category: "Greys" },
    { name: "Ash Grey", code: "2950", hex: "#B2BEB5", category: "Greys" },
    { name: "Steel Grey", code: "2920", hex: "#71797E", category: "Greys" },
    { name: "Dove Grey", code: "2910", hex: "#6D6D6D", category: "Greys" },
    { name: "Slate", code: "2940", hex: "#708090", category: "Greys" },
    { name: "Misty Morning", code: "2915", hex: "#BCC6CC", category: "Greys" }
  ]
};
