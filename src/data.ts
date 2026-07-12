import { Product } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "toothbrush",
    name: "Ayodhya Cedarwood & Brass Toothbrush",
    category: "toothbrush",
    price: 1850,
    rating: 4.9,
    reviewsCount: 124,
    tagline: "A ceremonial tool for physical and subtle purifications.",
    description: "Crafted by hand from sustainably sourced Indian Cedar wood and weighted with an elegant, polished brass collar. Engineered with charcoal-infused ultra-soft tapered bristles that massage the gums and stimulate micro-circulation, elevating the simple act of waking into a sacred morning abhyanga.",
    ingredients: [
      "Sustainably harvested Himalayan Cedar (Devadaru) wood",
      "Pure recycled brass weighting collar",
      "BPA-free bamboo charcoal-infused ultra-fine nylon bristles"
    ],
    ritual: "Hold by the warm brass collar, letting your palm register its reassuring weight. Brush with slow, intentional circular sweeps. Rinse with warm water and store upright in an open ceramic or brass container to allow the cedar's natural resins to breathe.",
    packaging: "Encased in an unbleached cotton envelope hand-stamped with marigold dyes and placed inside a slide-out rigid tube of gold-pressed recycled paperboard.",
    sourcing: "Cedar wood is salvaged from fallen branches in Himachali temple grounds; brass is cast in small artisanal foundries in Moradabad, Uttar Pradesh.",
    image: "/src/assets/images/neem_saffron_toothpaste_1783887915243.jpg",
    scentProfile: {
      primary: "Earthy Cedarwood",
      secondary: "Warmed Metal",
      intensity: "Mild"
    }
  },
  {
    id: "toothpaste",
    name: "Kailash Saffron & Neem Toothpaste",
    category: "toothpaste",
    price: 1200,
    rating: 4.8,
    reviewsCount: 310,
    tagline: "Gold-flecked luxury oral purification elixir.",
    description: "A decadent, non-foaming cleansing cream crafted from pure Kashmiri Saffron thread extract, antiseptic neem bark, and dynamic Himalayan crystal minerals. Formulated according to classical Ayurvedic recipes to safely brighten enamel, tone gum tissues, and leave a warm, luxurious herbal breath that lingers like temple sweet-grass.",
    ingredients: [
      "Pure Kashmiri Saffron (Kesar) thread extract",
      "Cold-pressed Neem bark powder (antimicrobial)",
      "Holy Basil (Tulsi) distillate",
      "Crystalline Himalayan Rock Salt (mineralizing)",
      "Organic Spearmint and Clove essential oils",
      "Melted vegetable-glycerine base"
    ],
    ritual: "Squeeze a small, pea-sized portion onto your wood toothbrush. Cleanse with focus for two entire minutes. Inhale the aromatic steam of mint, clove, and warm saffron as you rinse.",
    packaging: "A beautiful, squeeze-fold pure aluminum tube decorated with a repeating marigold-garland motif in gold foil, fitted with an octagonal brass cap.",
    sourcing: "Saffron threads are hand-plucked during the autumn bloom in Pampore, Kashmir; organic Neem leaves are sourced from community co-ops in Rajasthan.",
    image: "/src/assets/images/neem_saffron_toothpaste_1783887915243.jpg",
    scentProfile: {
      primary: "Autumnal Saffron",
      secondary: "Clove & Holy Basil",
      intensity: "Rich"
    }
  },
  {
    id: "soap",
    name: "Kashi Sandalwood & Vetiver Soap Block",
    category: "soap",
    price: 950,
    rating: 4.9,
    reviewsCount: 452,
    tagline: "An ancient, cold-pressed grounding snana block.",
    description: "A dense, triple-milled bathing block rich in genuine Himalayan Sandalwood oil, hand-harvested wild Vetiver (Khus) root fibers, and pure cold-pressed coconut cream. It releases a thick, velvet lather that blankets the skin in moisture while the wild Vetiver roots gently exfoliate, removing both physical debris and stagnant energies.",
    ingredients: [
      "100% pure Sandalwood (Chandan) essential oil",
      "Wild-crafted Vetiver (Khus) root fibers",
      "Cold-pressed coconut cream & virgin olive oil",
      "Organic Turmeric (Haldi) root juice",
      "Saponified oils of kokum and sal butter"
    ],
    ritual: "Glid the block over warm, wet skin, allowing the exposed vetiver root fibers to gently massage your shoulders and pressure points. Let the dense chandan steam settle in your lungs for one minute before a pure, cool rinse.",
    packaging: "Wrapped by hand in wax paper, sealed with a red wax emblem, and enclosed in a rigid, block-printed box made of hand-loomed khadi cotton paper.",
    sourcing: "Sandalwood is legally cultivated and distilled under Karnataka state supervision; Vetiver roots are wild-harvested along riverbanks in Bihar.",
    image: "/src/assets/images/sandalwood_soap_1783887890667.jpg",
    scentProfile: {
      primary: "Creamy Mysore Sandalwood",
      secondary: "Damp Earthy Vetiver",
      intensity: "Intense"
    }
  },
  {
    id: "candle",
    name: "Haveli Jasmine & Cardamom Candle",
    category: "candle",
    price: 2450,
    rating: 5.0,
    reviewsCount: 189,
    tagline: "A slow-burning wax diya of courtyard memories.",
    description: "Hand-poured pure soy and coconut wax placed within a heavyweight, hand-carved pure brass container featuring ornate Jaali (lattice) cuts. Scented with highly concentrated Jasmine Sambac absolute, crushed wild Cardamom pods, and a base of resinous Oudh. When lit, it projects a dancing, lace-like golden shadow across the walls, filling the space with the warm nostalgia of an ancient haveli courtyard.",
    ingredients: [
      "100% natural, biodegradable soy and coconut wax blend",
      "Pure cotton wick pre-dipped in sandalwood oil",
      "Jasmine Sambac floral absolute",
      "Green Cardamom seed oil",
      "Wild Assam Oudh resin extract"
    ],
    ritual: "Trim the cotton wick to 1/4 inch before each burn. Allow the candle to burn for at least 2 hours on its first lighting to create an even pool of wax. Sip warm tea and let your gaze rest on the golden light reflecting through the brass jaali.",
    packaging: "Wrapped in deep maroon velvet fabric, secured with a golden thread, and nested inside a luxury hard-shell box with gold-foil paisley borders.",
    sourcing: "Jasmine absolute is distilled in Madurai, Tamil Nadu; the heavy brass container is hand-carved by hereditary metal craftsmen in Jodhpur, Rajasthan.",
    image: "/src/assets/images/jasmine_candle_1783887903028.jpg",
    scentProfile: {
      primary: "Bloomed Jasmine Sambac",
      secondary: "Green Cardamom & Oudh",
      intensity: "Intense"
    }
  }
];
