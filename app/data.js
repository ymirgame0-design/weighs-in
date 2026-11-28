// Every deal on the board, one object each: what it is, who sells it, what it costs now, what it cost before,
// where on the store you buy it, and who showed that price to this agent and when.
//
// `key` groups the same product across stores, so the board can say which shop is cheapest instead of trusting
// each ad's own "was" price. `listRaised` marks a deal whose usual price the source itself says went up this year,
// which is the difference between a real markdown and a discount off an invented one.
//
// Prices were read on CHECKED_AT from the five sources in SOURCES; `source` on each deal names the one that showed it,
// and `short` is that source's name as it fits in a table cell.

export const CHECKED_AT = '2026-11-28T14:05:00Z';

export const SOURCES = [
  { id: 'cnet', short: 'CNET', name: 'CNET live Black Friday blog', date: '2026-11-27', url: 'https://www.cnet.com/news-live/black-friday-deals-live-blog-2026-11-27/' },
  { id: 'yahoo', short: 'Yahoo', name: 'Yahoo Shopping roundup', date: '2026-11-24', url: 'https://shopping.yahoo.com/deals/articles/best-black-friday-2026-deals-202329157.html' },
  { id: 'adscan', short: 'TechResearch', name: 'store ad roundup (TechResearch)', date: '2026-11-27', url: 'https://techresearchonline.com/news/black-friday-sales-amazon-walmart-best-buy-target/' },
  { id: 'strategist', short: 'Strategist', name: 'The Strategist, Walmart deals', date: '2026-11-25', url: 'https://nymag.com/strategist/article/best-walmart-black-friday-cyber-monday-deals-2026.html' },
  { id: 'nbc', short: 'NBC', name: 'NBC News Select, Walmart deals', date: '2026-11-26', url: 'https://www.nbcnews.com/select/shopping/walmart-black-friday-deals-2026-rcna611473' },
];

export const DEALS = [
  // ---- Amazon
  { id: 'airpods-pro-3-amazon', key: 'airpods-pro-3', product: 'Apple AirPods Pro 3', store: 'Amazon', category: 'Audio', price: 149, was: 249, source: 'cnet', note: 'CNET calls $149 a new record low for this model.' },
  { id: 'macbook-air-m5-amazon', key: 'macbook-air-13-m5', product: '13-inch MacBook Air, M5', store: 'Amazon', category: 'Laptops', price: 999, was: 1299, source: 'adscan' },
  { id: 'fire-tv-stick-4k-amazon', key: 'fire-tv-stick-4k', product: 'Fire TV Stick 4K', store: 'Amazon', category: 'Streaming', price: 20, was: 60, source: 'adscan', listRaised: true, note: 'Amazon raised this line\'s list price this year, so the 60 is a marked-up usual, not last year\'s.' },
  { id: 'echo-dot-amazon', key: 'echo-dot', product: 'Echo Dot (5th gen)', store: 'Amazon', category: 'Smart home', price: 40, was: 80, source: 'yahoo', listRaised: true, note: 'Same list-price caveat as the Fire TV line.' },
  { id: 'breville-barista-pro-amazon', key: 'breville-barista-pro', product: 'Breville Barista Pro espresso machine', store: 'Amazon', category: 'Kitchen', price: 630, was: 850, source: 'yahoo' },
  { id: 'nutribullet-pro-plus-amazon', key: 'nutribullet-pro-plus', product: 'NutriBullet Pro+ blender', store: 'Amazon', category: 'Kitchen', price: 80, was: 135, source: 'yahoo' },
  { id: 'rubbermaid-9-pack-amazon', key: 'rubbermaid-glass-9', product: 'Rubbermaid glass storage, 9-pack', store: 'Amazon', category: 'Kitchen', price: 50, was: 80, source: 'yahoo' },
  { id: 'rubbermaid-44-pack-amazon', key: 'rubbermaid-44', product: 'Rubbermaid food storage, 44-pack', store: 'Amazon', category: 'Kitchen', price: 70, was: 130, source: 'yahoo' },
  { id: 'soundcore-anc-amazon', key: 'soundcore-anc', product: 'Soundcore by Anker noise-cancelling earbuds', store: 'Amazon', category: 'Audio', price: 26, was: 50, source: 'yahoo' },
  { id: 'amazon-thermostat-amazon', key: 'amazon-smart-thermostat', product: 'Amazon Smart Thermostat', store: 'Amazon', category: 'Smart home', price: 57, was: 80, source: 'yahoo' },
  { id: 'blueair-humidifier-amazon', key: 'blueair-humidifier', product: 'Blueair Invisible Mist humidifier', store: 'Amazon', category: 'Home', price: 100, was: 150, source: 'yahoo' },
  { id: 'roborock-q7-m5-amazon', key: 'roborock-q7-m5', product: 'Roborock Q7 M5+ robot vacuum', store: 'Amazon', category: 'Vacuums', price: 200, was: 360, source: 'yahoo' },
  { id: 'blink-doorbell-amazon', key: 'blink-outdoor-doorbell', product: 'Blink Outdoor doorbell', store: 'Amazon', category: 'Smart home', price: 66, was: 66, source: 'yahoo', note: 'No markdown shown at the source: listed at $66 with no usual price alongside.' },
  { id: 'away-carry-on-amazon', key: 'away-22-carry-on', product: 'Away 22-inch carry-on', store: 'Amazon', category: 'Home', price: 206, was: 275, source: 'yahoo' },
  { id: 'stanley-tumbler-amazon', key: 'stanley-40oz', product: 'Stanley 40 oz tumbler', store: 'Amazon', category: 'Kitchen', price: 23, was: 45, source: 'yahoo' },
  { id: 'conair-steamer-amazon', key: 'conair-handheld-steamer', product: 'Conair handheld garment steamer', store: 'Amazon', category: 'Home', price: 47, was: 70, source: 'yahoo' },
  { id: 'sony-turntable-amazon', key: 'sony-bluetooth-turntable', product: 'Sony Bluetooth turntable', store: 'Amazon', category: 'Audio', price: 238, was: 398, source: 'yahoo' },
  { id: 'thinkya-cd-amazon', key: 'thinkya-ja310r', product: 'Thinkya JA-310R Bluetooth CD player', store: 'Amazon', category: 'Audio', price: 81, was: 100, source: 'yahoo' },
  { id: 'lego-rhino-amazon', key: 'lego-creator-rhino', product: 'LEGO Creator 3-in-1 Majestic Rhino', store: 'Amazon', category: 'Toys', price: 30, was: 60, source: 'yahoo' },
  { id: 'magna-tiles-amazon', key: 'magna-tiles-100', product: 'Magna-Tiles, 100-piece set', store: 'Amazon', category: 'Toys', price: 84, was: 120, source: 'yahoo' },
  { id: 'tcl-qm8l-65-amazon', key: 'tcl-qm8l-65', product: 'TCL QM8L 65-inch 4K Google TV', store: 'Amazon', category: 'TV', price: 998, was: 2500, source: 'cnet', note: 'CNET\'s top TV pick of the year at 60% off list.' },
  { id: 'coway-mighty-amazon', key: 'coway-mighty', product: 'Coway Mighty air purifier', store: 'Amazon', category: 'Home', price: 144, was: 230, source: 'yahoo' },

  // ---- Target
  { id: 'airpods-pro-3-target', key: 'airpods-pro-3', product: 'Apple AirPods Pro 3', store: 'Target', category: 'Audio', price: 150, was: 250, source: 'yahoo' },
  { id: 'ipad-11-target', key: 'ipad-11', product: 'Apple iPad, 11-inch', store: 'Target', category: 'Tablets', price: 380, was: 450, source: 'yahoo' },
  { id: 'ipad-air-target', key: 'ipad-air-11', product: 'Apple iPad Air, 11-inch', store: 'Target', category: 'Tablets', price: 650, was: 750, source: 'yahoo' },
  { id: 'watch-s12-target', key: 'watch-series-12', product: 'Apple Watch Series 12', store: 'Target', category: 'Wearables', price: 300, was: 400, source: 'yahoo' },
  { id: 'roku-40-tv-target', key: 'roku-40-smart-tv', product: 'Roku 40-inch smart TV', store: 'Target', category: 'TV', price: 130, was: 170, source: 'yahoo' },
  { id: 'hiro-roku-43-target', key: 'hiro-roku-43', product: 'Hiro Roku HD TV, 43-inch', store: 'Target', category: 'TV', price: 80, was: 180, source: 'yahoo' },
  { id: 'westinghouse-43-target', key: 'westinghouse-43-xumo', product: 'Westinghouse 43-inch Xumo smart TV', store: 'Target', category: 'TV', price: 200, was: 250, source: 'yahoo' },
  { id: 'airpods-max-2-target', key: 'airpods-max-2', product: 'Apple AirPods Max 2', store: 'Target', category: 'Audio', price: 430, was: 550, source: 'yahoo' },
  { id: 'airtag-1-target', key: 'airtag-1-pack', product: 'Apple AirTag, one-pack', store: 'Target', category: 'Smart home', price: 19, was: 30, source: 'yahoo' },
  { id: 'ihome-tag-2-target', key: 'ihome-tracker-2', product: 'iHome wireless tracker tag, 2-pack', store: 'Target', category: 'Smart home', price: 25, was: 50, source: 'yahoo' },
  { id: 'keyboard-folio-target', key: 'magic-keyboard-folio', product: 'Apple Magic Keyboard Folio for iPad', store: 'Target', category: 'Tablets', price: 200, was: 250, source: 'yahoo' },
  { id: 'oura-5-target', key: 'oura-ring-5', product: 'Oura Ring 5', store: 'Target', category: 'Wearables', price: 300, was: 400, source: 'yahoo' },
  { id: 'roku-stick-target', key: 'roku-streaming-stick', product: 'Roku Streaming Stick', store: 'Target', category: 'Streaming', price: 20, was: 40, source: 'yahoo' },
  { id: 'dualsense-target', key: 'dualsense-ps5', product: 'DualSense controller, PS5', store: 'Target', category: 'Gaming', price: 65, was: 85, source: 'yahoo' },

  // ---- Walmart
  { id: 'airpods-pro-3-walmart', key: 'airpods-pro-3', product: 'Apple AirPods Pro 3', store: 'Walmart', category: 'Audio', price: 149, was: 249, source: 'cnet' },
  { id: 'samsung-75-tv-walmart', key: 'samsung-75-uhdtv', product: 'Samsung 75-inch UHD smart TV', store: 'Walmart', category: 'TV', price: 1300, was: 1998, source: 'yahoo' },
  { id: 'samsung-65-u8000h-walmart', key: 'samsung-65-u8000h', product: 'Samsung 65-inch U8000H smart TV', store: 'Walmart', category: 'TV', price: 298, was: 378, source: 'yahoo' },
  { id: 'watch-s12-walmart', key: 'watch-series-12', product: 'Apple Watch Series 12', store: 'Walmart', category: 'Wearables', price: 299, was: 399, source: 'yahoo' },
  { id: 'dyson-v8-walmart', key: 'dyson-v8', product: 'Dyson V8 Cyclone cordless vacuum', store: 'Walmart', category: 'Vacuums', price: 300, was: 450, source: 'yahoo' },
  { id: 'dyson-v10-walmart', key: 'dyson-v10-konical', product: 'Dyson V10 Konical stick vacuum', store: 'Walmart', category: 'Vacuums', price: 350, was: 500, source: 'yahoo' },
  { id: 'coway-mighty-walmart', key: 'coway-mighty', product: 'Coway Mighty air purifier', store: 'Walmart', category: 'Home', price: 144, was: 240, source: 'yahoo' },
  { id: 'roborock-q-walmart', key: 'roborock-q-series', product: 'Roborock Q Series robot vacuum', store: 'Walmart', category: 'Vacuums', price: 200, was: 430, source: 'yahoo' },
  { id: 'ironmax-mower-walmart', key: 'ironmax-mower', product: 'IronMax corded lawn mower', store: 'Walmart', category: 'Tools', price: 140, was: 229, source: 'yahoo' },
  { id: 'donner-amp-walmart', key: 'donner-keyboard-amp', product: 'Donner keyboard amplifier', store: 'Walmart', category: 'Audio', price: 110, was: 135, source: 'yahoo' },
  { id: 'safavieh-rug-walmart', key: 'safavieh-paxton-rug', product: 'Safavieh Luxe Paxton shag rug', store: 'Walmart', category: 'Home', price: 170, was: 304, source: 'yahoo' },
  { id: 'eufy-lights-walmart', key: 'eufy-outdoor-lights', product: 'Eufy permanent outdoor lights', store: 'Walmart', category: 'Home', price: 95, was: 120, source: 'yahoo' },
  { id: 'apple-pencil-walmart', key: 'apple-pencil', product: 'Apple Pencil', store: 'Walmart', category: 'Tablets', price: 49, was: 79, source: 'yahoo' },
  { id: 'miele-c1-walmart', key: 'miele-c1', product: 'Miele Classic C1 canister vacuum', store: 'Walmart', category: 'Vacuums', price: 300, was: 399, source: 'strategist' },
  { id: 'kitchenaid-knives-walmart', key: 'kitchenaid-13-knives', product: 'KitchenAid 13-piece knife set with board', store: 'Walmart', category: 'Kitchen', price: 25, was: 98, source: 'strategist' },
  { id: 'nespresso-vertuo-pop-walmart', key: 'nespresso-vertuo-pop', product: 'Nespresso Vertuo Pop', store: 'Walmart', category: 'Kitchen', price: 59, was: 119, source: 'nbc' },

  // ---- Best Buy
  { id: 'airpods-pro-3-bestbuy', key: 'airpods-pro-3', product: 'Apple AirPods Pro 3', store: 'Best Buy', category: 'Audio', price: 179.99, was: 249.99, source: 'nbc' },
  { id: 'macbook-air-m5-bestbuy', key: 'macbook-air-13-m5', product: '13-inch MacBook Air, M5', store: 'Best Buy', category: 'Laptops', price: 1049, was: 1299, source: 'adscan' },
  { id: 'iphone-17-pro-bestbuy', key: 'iphone-17-pro', product: 'iPhone 17 Pro', store: 'Best Buy', category: 'Phones', price: 1099.99, was: 1199.99, source: 'adscan' },
  { id: 'tcl-65-4k-bestbuy', key: 'tcl-65-4k', product: 'TCL 65-inch 4K TV', store: 'Best Buy', category: 'TV', price: 229.99, was: 469.99, source: 'adscan' },
  { id: 'hp-omnibook-5-bestbuy', key: 'hp-omnibook-5', product: 'HP OmniBook 5, 14-inch OLED', store: 'Best Buy', category: 'Laptops', price: 449.99, was: 799.99, source: 'adscan' },
  { id: 'sony-anc-bestbuy', key: 'sony-anc-headphones', product: 'Sony wireless noise-cancelling headphones', store: 'Best Buy', category: 'Audio', price: 169, was: 398, source: 'adscan' },
  { id: 'insignia-40-firetv-bestbuy', key: 'insignia-40-fire-tv', product: 'Insignia 40-inch Fire TV', store: 'Best Buy', category: 'TV', price: 89.99, was: 149.99, source: 'adscan' },
  { id: 'galaxy-s26-fe-bestbuy', key: 'galaxy-s26-fe', product: 'Samsung Galaxy S26 FE', store: 'Best Buy', category: 'Phones', price: 500, was: 700, source: 'yahoo' },
  { id: 'ipad-11-bestbuy', key: 'ipad-11', product: 'Apple iPad, 11-inch', store: 'Best Buy', category: 'Tablets', price: 399, was: 449, source: 'yahoo' },
  { id: 'watch-s12-bestbuy', key: 'watch-series-12', product: 'Apple Watch Series 12', store: 'Best Buy', category: 'Wearables', price: 329, was: 399, source: 'yahoo' },
  { id: 'oura-5-bestbuy', key: 'oura-ring-5', product: 'Oura Ring 5', store: 'Best Buy', category: 'Wearables', price: 299, was: 399, source: 'yahoo' },
  { id: 'hp-14-laptop-bestbuy', key: 'hp-14-laptop', product: 'HP 14-inch laptop', store: 'Best Buy', category: 'Laptops', price: 180, was: 350, source: 'yahoo' },
  { id: 'lenovo-yoga-bestbuy', key: 'lenovo-yoga-touch', product: 'Lenovo Yoga touchscreen laptop', store: 'Best Buy', category: 'Laptops', price: 650, was: 1000, source: 'yahoo' },
  { id: 'hisense-98-bestbuy', key: 'hisense-98-qd5', product: 'Hisense 98-inch QD5 4K TV', store: 'Best Buy', category: 'TV', price: 800, was: 2500, source: 'yahoo' },
  { id: 'vivitar-camera-bestbuy', key: 'vivitar-snapshot', product: 'Vivitar SnapShot digital camera', store: 'Best Buy', category: 'Cameras', price: 16, was: 26, source: 'yahoo' },

  // ---- Home Depot
  { id: 'ryobi-pet-vac-hd', key: 'ryobi-pet-stick-vac', product: 'Ryobi One+ cordless pet stick vacuum', store: 'Home Depot', category: 'Vacuums', price: 199, was: 279, source: 'yahoo' },
  { id: 'dyson-v10-hd', key: 'dyson-v10-konical', product: 'Dyson V10 Konical stick vacuum', store: 'Home Depot', category: 'Vacuums', price: 350, was: 500, source: 'yahoo' },
  { id: 'shark-stick-hd', key: 'shark-cordless-stick', product: 'Shark cordless stick vacuum', store: 'Home Depot', category: 'Vacuums', price: 169, was: 299, source: 'yahoo' },
  { id: 'ryobi-6-tool-hd', key: 'ryobi-6-tool-kit', product: 'Ryobi One+ 6-tool combo kit', store: 'Home Depot', category: 'Tools', price: 199, was: 299, source: 'yahoo' },
  { id: 'milwaukee-multitool-hd', key: 'milwaukee-oscillating', product: 'Milwaukee oscillating multi-tool kit', store: 'Home Depot', category: 'Tools', price: 119, was: 199, source: 'yahoo' },
  { id: 'husky-tool-set-hd', key: 'husky-310-piece', product: 'Husky 310-piece mechanics tool set', store: 'Home Depot', category: 'Tools', price: 99, was: 199, source: 'yahoo' },

  // ---- subscriptions and one-offs
  { id: 'paramount-plus-cnet', key: 'paramount-plus-annual', product: 'Paramount+ Premium, one year (code saveannual50)', store: 'Paramount+', category: 'Streaming', price: 70, was: 140, source: 'cnet', note: 'Annual plan; the code has to be applied at checkout.' },
  { id: 'tcl-qm8l-75-amazon', key: 'tcl-qm8l-75', product: 'TCL QM8L 75-inch 4K Google TV', store: 'Amazon', category: 'TV', price: 1398, was: 3000, source: 'cnet' },
];
