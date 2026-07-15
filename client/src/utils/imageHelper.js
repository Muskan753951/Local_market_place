/**
 * Helper to get fallback images for products and stores when local files are missing
 */

const getHash = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
};

const BACKEND_URL = import.meta.env.VITE_API_URL
  ? import.meta.env.VITE_API_URL.replace(/\/api\/?$/, "")
  : "http://https://local-market-place-dos0.onrender.com";

export const getImageUrl = (image, fallback) => {
  if (!image) return fallback;
  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }
  return `${BACKEND_URL}/uploads/${image}`;
};

const groceryImages = [
  "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=60", // shelves
  "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=600&auto=format&fit=crop&q=60", // grocery market
  "https://images.unsplash.com/photo-1547058881-aa0edd92aab3?w=600&auto=format&fit=crop&q=60", // grains/beans
  "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&auto=format&fit=crop&q=60", // spices
  "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=60", // bread/flour
  "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&auto=format&fit=crop&q=60", // kitchen ingredients
  "https://images.unsplash.com/photo-1608686207856-001b95cf60ca?w=600&auto=format&fit=crop&q=60", // organic items
  "https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?w=600&auto=format&fit=crop&q=60", // grocery cart
  "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=600&auto=format&fit=crop&q=60", // wholesome bowl
  "https://images.unsplash.com/photo-1628102476695-8d4b95f2753c?w=600&auto=format&fit=crop&q=60"  // packaged products
];

const electronicsImages = [
  "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&auto=format&fit=crop&q=60", // tech gadgets
  "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=60", // microchip
  "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600&auto=format&fit=crop&q=60", // computer setup
  "https://images.unsplash.com/photo-1496181130204-7552cc14ac1a?w=600&auto=format&fit=crop&q=60", // notebook laptop
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=60", // headphones
  "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop&q=60", // gaming keyboard
  "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=60", // dual monitors
  "https://images.unsplash.com/photo-1563770660941-20978e870e26?w=600&auto=format&fit=crop&q=60", // smart mobile
  "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600&auto=format&fit=crop&q=60", // laptop screen
  "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&auto=format&fit=crop&q=60"  // modern devices
];

const fashionImages = [
  "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&auto=format&fit=crop&q=60", // apparel hanger
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&auto=format&fit=crop&q=60", // clothes collection
  "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=600&auto=format&fit=crop&q=60", // garments style
  "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=60", // casual shirt
  "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&auto=format&fit=crop&q=60", // denim jeans
  "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&auto=format&fit=crop&q=60", // shoes sneakers
  "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=600&auto=format&fit=crop&q=60", // clothing flatlay
  "https://images.unsplash.com/photo-1509319117193-57bab727e09d?w=600&auto=format&fit=crop&q=60", // outfit style
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&auto=format&fit=crop&q=60", // shopping bags
  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&auto=format&fit=crop&q=60"  // boutique shop
];

const furnitureImages = [
  "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&auto=format&fit=crop&q=60", // modern furniture
  "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=600&auto=format&fit=crop&q=60", // decor design
  "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&auto=format&fit=crop&q=60", // sofa couch
  "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?w=600&auto=format&fit=crop&q=60", // dining table
  "https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=600&auto=format&fit=crop&q=60", // office chair
  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&auto=format&fit=crop&q=60", // home workspace
  "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&auto=format&fit=crop&q=60", // living room
  "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=600&auto=format&fit=crop&q=60", // lamps and wood
  "https://images.unsplash.com/photo-1532372320978-9b4d7a92b24d?w=600&auto=format&fit=crop&q=60", // wooden cabinets
  "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&auto=format&fit=crop&q=60"  // cozy chair
];

const sportsImages = [
  "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&auto=format&fit=crop&q=60", // sports athlete
  "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&auto=format&fit=crop&q=60", // badminton racket
  "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&auto=format&fit=crop&q=60", // cricket stadium
  "https://images.unsplash.com/photo-1592419044706-39796d40f98c?w=600&auto=format&fit=crop&q=60", // yoga mat
  "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600&auto=format&fit=crop&q=60", // fitness gears
  "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=600&auto=format&fit=crop&q=60", // active lifestyle
  "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=60", // weights dumbbells
  "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&auto=format&fit=crop&q=60", // workout zone
  "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=600&auto=format&fit=crop&q=60", // sport accessories
  "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?w=600&auto=format&fit=crop&q=60"  // tennis racket
];

const generalImages = [
  "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=600&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=600&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&auto=format&fit=crop&q=60"
];

export const getProductFallback = (product) => {
  const name = (product?.productName || "").toLowerCase();

  // Safely extract category name whether it is a populated object or a simple string
  let cat = "";
  if (product?.category) {
    if (typeof product.category === "object" && product.category.categoryName) {
      cat = product.category.categoryName.toLowerCase();
    } else if (typeof product.category === "string") {
      cat = product.category.toLowerCase();
    }
  }

  // 1. SPECIFIC PRODUCT NAME MATCHES (For maximum customisation and accuracy)
  if (name.includes("milk")) {
    return "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&auto=format&fit=crop&q=60";
  }
  if (name.includes("salt")) {
    return "https://images.unsplash.com/photo-1604830990424-ab29907c4f0c?w=600&auto=format&fit=crop&q=60";
  }
  if (name.includes("rice")) {
    return "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&auto=format&fit=crop&q=60";
  }
  if (name.includes("maggi") || name.includes("noodle")) {
    return "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=600&auto=format&fit=crop&q=60";
  }
  if (name.includes("atta") || name.includes("flour") || name.includes("wheat")) {
    return "https://images.unsplash.com/photo-1574316071802-0d684efa7bf5?w=600&auto=format&fit=crop&q=60";
  }
  if (name.includes("laptop") || name.includes("computer")) {
    return "https://images.unsplash.com/photo-1496181130204-7552cc14ac1a?w=600&auto=format&fit=crop&q=60";
  }
  if (name.includes("watch") || name.includes("smartwatch")) {
    return "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=60";
  }
  if (name.includes("earbud") || name.includes("headphone") || name.includes("earphone")) {
    return "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=60";
  }
  if (name.includes("shirt")) {
    return "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=60";
  }
  if (name.includes("jeans") || name.includes("denim") || name.includes("pant")) {
    return "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&auto=format&fit=crop&q=60";
  }
  if (name.includes("sneaker") || name.includes("shoe")) {
    return "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&auto=format&fit=crop&q=60";
  }
  if (name.includes("dining") || name.includes("table")) {
    return "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?w=600&auto=format&fit=crop&q=60";
  }
  if (name.includes("chair") || name.includes("stool")) {
    return "https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=600&auto=format&fit=crop&q=60";
  }
  if (name.includes("sofa") || name.includes("couch")) {
    return "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&auto=format&fit=crop&q=60";
  }
  if (name.includes("racket") || name.includes("badminton")) {
    return "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&auto=format&fit=crop&q=60";
  }
  if (name.includes("ball") || name.includes("cricket")) {
    return "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&auto=format&fit=crop&q=60";
  }
  if (name.includes("mat") || name.includes("yoga")) {
    return "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&auto=format&fit=crop&q=60";
  }

  // 2. DYNAMIC RANDOMIZED FALLBACK BY CATEGORY (Ensuring unique images per item)
  const hashVal = getHash(product?.productName || "product");

  if (cat.includes("milk") || cat.includes("grocery") || cat.includes("food") || cat.includes("staple")) {
    return groceryImages[hashVal % groceryImages.length];
  }
  if (cat.includes("electronic") || cat.includes("tech") || cat.includes("appliance")) {
    return electronicsImages[hashVal % electronicsImages.length];
  }
  if (cat.includes("fashion") || cat.includes("clothing") || cat.includes("apparel") || cat.includes("garment")) {
    return fashionImages[hashVal % fashionImages.length];
  }
  if (cat.includes("furniture") || cat.includes("home") || cat.includes("decor")) {
    return furnitureImages[hashVal % furnitureImages.length];
  }
  if (cat.includes("sport") || cat.includes("fitness") || cat.includes("game")) {
    return sportsImages[hashVal % sportsImages.length];
  }

  return generalImages[hashVal % generalImages.length];
};

export const getStoreFallback = (store) => {
  const name = (store?.storeName || "").toLowerCase();

  let category = "";
  if (store?.storeCategory) {
    if (typeof store.storeCategory === "object" && store.storeCategory.categoryName) {
      category = store.storeCategory.categoryName.toLowerCase();
    } else if (typeof store.storeCategory === "string") {
      category = store.storeCategory.toLowerCase();
    }
  }

  // 1. SPECIFIC STORE NAME MATCHES
  if (name.includes("ramesh") || name.includes("grocery") || category.includes("grocery") || category.includes("food")) {
    return "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=600&auto=format&fit=crop&q=60";
  }
  if (name.includes("apex") || name.includes("electronic") || category.includes("electronic") || category.includes("tech")) {
    return "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600&auto=format&fit=crop&q=60";
  }
  if (name.includes("anita") || name.includes("fashion") || category.includes("fashion") || category.includes("clothing")) {
    return "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&auto=format&fit=crop&q=60";
  }
  if (name.includes("deco") || name.includes("furniture") || category.includes("furniture") || category.includes("home")) {
    return "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=600&auto=format&fit=crop&q=60";
  }
  if (name.includes("active") || name.includes("sport") || category.includes("sport") || category.includes("fitness")) {
    return "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&auto=format&fit=crop&q=60";
  }

  // Dynamic fallback for any other stores using hash mapping
  const hashVal = getHash(store?.storeName || "store");
  const storeFallbacks = [
    "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=600&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=600&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=600&auto=format&fit=crop&q=60"
  ];
  return storeFallbacks[hashVal % storeFallbacks.length];
};
