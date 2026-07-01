import { Product } from '../types';

export const SEED_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Zebra DS2208 2D Handheld Barcode Scanner',
    description: 'High-performance corded handheld scanner that reads both 1D and 2D barcodes instantly. Plug-and-play USB connection ideal for busy retail checkouts.',
    longDescription: 'The Zebra DS2208 is an affordable, easy-to-use 2D imager that doesn\'t compromise performance or features for price. It offers out-of-the-box simplicity with a pre-configured, ready-to-use setup. It reads both printed and electronic barcodes with instant point-and-shoot scanning. Highly ruggedized design built to survive repeated drops to concrete, making it the industry standard for retail automation.',
    price: 149.00,
    category: 'Scanners',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80',
    stock: 45,
    brand: 'Zebra',
    badge: 'Best Seller',
    specs: {
      'Technology': '2D Area Imager',
      'Connectivity': 'USB Corded (Included)',
      'Scan Speed': 'Up to 30 in./76.2 cm. per second',
      'Drop Rating': 'Withstands multiple 5.0 ft./1.5 m drops to concrete',
      'Warranty': '5-Year Manufacturer Warranty',
      'Weight': '5.7 oz / 161.6 g'
    }
  },
  {
    id: 'prod-2',
    name: 'Epson TM-T88VI High-Speed Thermal Receipt Printer',
    description: 'State-of-the-art POS printer offering ultra-fast print speeds up to 350mm/s, built-in USB + Ethernet, and smart mobile pairing capabilities.',
    longDescription: 'The Epson TM-T88VI is the revolutionary point-of-sale thermal printer that helps retailers and hospitality merchants add cloud and mobile web services to traditional POS systems. It supports co-existence, allowing printing from web-based or native tablet applications and legacy desktop PCs simultaneously. It boasts energy-saving capabilities and paper-saving functions to reduce operational overhead.',
    price: 359.00,
    category: 'Printers',
    image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=600&q=80',
    stock: 28,
    brand: 'Epson',
    badge: 'Professional',
    specs: {
      'Print Speed': 'Up to 350 mm/sec (13.8 in/sec)',
      'Interfaces': 'USB + Ethernet + Serial (Built-in)',
      'Paper Width': '80 mm / 58 mm adjustable',
      'Cutter Life': '3 million cuts',
      'Printhead Life': '200 km (124 miles) of printed paper',
      'Special Tech': 'NFC and Bluetooth Beacon pairing support'
    }
  },
  {
    id: 'prod-3',
    name: 'Elo Touch 15I1 POS Touchscreen Terminal',
    description: 'All-in-one commercial-grade touchscreen terminal. Features a bright, responsive 15.6" screen, integrated Intel Core i3 processor, and premium stand.',
    longDescription: 'The Elo Touch I-Series POS terminal delivers commercial-grade reliability with an elegant, modern design. Built with Intel\'s high-performance 8th Gen processors, fast DDR4 RAM, and robust SSD storage, it easily powers heavy inventory and database POS software. Highly modular design supports optional integrated accessories such as magnetic stripe card readers, rear-facing customer displays, and barcode readers.',
    price: 1249.00,
    category: 'POS Systems',
    image: 'https://images.unsplash.com/photo-1556742208-999815fca738?auto=format&fit=crop&w=600&q=80',
    stock: 12,
    brand: 'Elo Touch',
    badge: 'Premium',
    specs: {
      'Display': '15.6-inch PCAP Multi-Touch (Full HD)',
      'Processor': 'Intel Core i3 (Dual-Core, 3.2 GHz)',
      'RAM': '8GB DDR4 (Expandable to 32GB)',
      'Storage': '128GB Solid State Drive (SSD)',
      'OS Options': 'Windows 10 IoT Enterprise / Linux Compatible',
      'VESA Mount': '75mm x 75mm standard wall/pole mount'
    }
  },
  {
    id: 'prod-4',
    name: 'Honeywell Voyager 1472g Wireless 2D Scanner',
    description: 'Professional wireless area-imaging scanner with an extended Bluetooth range of up to 30 meters. Perfect for retail inventory tracking.',
    longDescription: 'Designed for in-store retail workflows, the Honeywell Voyager Extreme Performance (XP) 1472g durable wireless scanner is highly accurate, easily capturing legacy 1D barcodes and modern 2D barcodes even on mobile phone screens or damaged paper labels. The robust wireless base provides charging and reliable Bluetooth Class 2 connectivity. Long battery life keeps operations flowing all day.',
    price: 289.00,
    category: 'Scanners',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=600&q=80',
    stock: 30,
    brand: 'Honeywell',
    badge: 'Hot Item',
    specs: {
      'Wireless Tech': 'Bluetooth v4.2 Class 2',
      'Radio Range': 'Up to 30 m / 100 ft (line of sight)',
      'Battery Capacity': '2,400 mAh Lithium-ion battery',
      'Battery Life': 'Up to 14 hours / 50,000 scans',
      'Illumination': 'Warm white LED pointer / Red targeting cross',
      'Sealing': 'IP42 dust and water protection'
    }
  },
  {
    id: 'prod-5',
    name: 'APG Series 4000 Heavy-Duty Cash Drawer',
    description: 'Industrial-strength steel cash drawer with a standard 5 Bill / 5 Coin till insert. Durable steel construction built for millions of transaction cycles.',
    longDescription: 'The APG Series 4000 is the ultimate high-volume cash drawer. Built from heavy-gauge industrial steel with steel ball-bearing rollers, it is engineered for absolute durability and security. Includes a standard dual-media slot, secure 4-function key lock, and a standard printer connection cable to open automatically when a receipt is printed from POS terminals.',
    price: 219.00,
    category: 'Cash Drawers',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1d704d3?auto=format&fit=crop&w=600&q=80',
    stock: 22,
    brand: 'APG Drawers',
    specs: {
      'Material': 'Thick heavy-gauge cold rolled steel',
      'Bill / Coin Till': '5 Bill / 5 Coin standard layout',
      'Lock Mechanism': '4-Function Lock (Locked Open, Online, Locked Closed, Manual)',
      'Interface': 'MultiPRO printer interface cable included',
      'Dimensions': '18.0 x 16.7 x 4.2 inches / 45.7 x 42.4 x 10.7 cm',
      'Test Cycle': 'Tested to over 4 million opens'
    }
  },
  {
    id: 'prod-6',
    name: 'Star Micronics mPOP Integrated POS Unit',
    description: 'Ultimate space-saving retail solution combining a 2" high-speed thermal receipt printer and an electronic cash drawer in one compact Bluetooth device.',
    longDescription: 'The Star Micronics mPOP (Mobile Point of Purchase) is a hybrid peripheral that seamlessly combines a compact thermal printer and a smooth electronic drawer. Connects effortlessly via Bluetooth or USB to iPad, Android tablet, or Windows computer. It is perfect for modern popup shops, boutique retail counters, or trendy restaurants looking to minimize counter clutter.',
    price: 499.00,
    category: 'POS Systems',
    image: 'https://images.unsplash.com/photo-1556740734-7f1a02d36f68?auto=format&fit=crop&w=600&q=80',
    stock: 8,
    brand: 'Star Micronics',
    badge: 'Popular',
    specs: {
      'Integration': 'Built-in 2-inch receipt printer & compact drawer',
      'Connectivity': 'Bluetooth 2.1 + USB for tablet/PC host',
      'Print Width': '58 mm paper width',
      'Print Speed': '100 mm per second',
      'Cash Till': '4 Bill / 4 or 6 Coin adjustable slots',
      'Power Source': 'Single internal AC power supply cable'
    }
  },
  {
    id: 'prod-7',
    name: 'Zebra ZD421 Direct Thermal Desktop Label Printer',
    description: 'Heavy-duty 4-inch barcode label printer. Direct thermal tech requires no ribbons. Perfect for shipping labels, barcodes, and pricing tags.',
    longDescription: 'The Zebra ZD421 direct thermal printer is built on the legacy of the industry-favorite GK Series, adding superior features, smart cloud management, and robust security. It features a new, intuitive user interface with 5 LED status icons, making troubleshooting and loading media easy. It provides print speeds up to 6 inches/sec for heavy-duty shipping workflows.',
    price: 399.00,
    category: 'Printers',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80',
    stock: 15,
    brand: 'Zebra',
    badge: 'New Arrival',
    specs: {
      'Print Method': 'Direct Thermal (No ink/ribbon required)',
      'Resolution': '203 DPI (8 dots per mm)',
      'Print Speed': 'Up to 6 in. / 152 mm per second',
      'Max Width': '4.09 inches / 104 mm printable width',
      'Sensors': 'Full-width moveable transmissive / multi-position reflective',
      'Warranty': '2-Year Manufacturer Warranty'
    }
  },
  {
    id: 'prod-8',
    name: 'Premium Thermal Receipt Paper Rolls (50-Pack)',
    description: 'Box of 50 high-quality, long-lasting 80mm thermal paper rolls. Designed for crisp, clean, smudge-free printing on all standard POS printers.',
    longDescription: 'Keep your cash register running with Star Paper Premium white thermal receipt paper rolls. Made with a top-grade sensitive thermal coating that reduces wear on your printer\'s printhead, these rolls are 100% BPA Free. Each roll has an end-of-roll warning stripe to alert cashiers when it is time to replace paper.',
    price: 59.00,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=600&q=80',
    stock: 120,
    brand: 'Star Paper',
    specs: {
      'Dimensions': '3-1/8 inch width (80mm) x 230 ft length (70m)',
      'Core Inner Size': '1/2 inch standard spindle size',
      'Paper Weight': '48 GSM High-Sensitivity Thermal Paper',
      'Safety': 'Certified 100% BPA Free',
      'Quantity': '50 individual paper rolls per box',
      'Shelf Life': 'Up to 5 years print legibility when stored properly'
    }
  }
];

// Helper functions for localized database state management
const STORAGE_KEY = 'retail_automation_products';

export function getStoredProducts(): Product[] {
  if (typeof window === 'undefined') return SEED_PRODUCTS;
  
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_PRODUCTS));
    return SEED_PRODUCTS;
  }
  
  try {
    return JSON.parse(stored);
  } catch (e) {
    console.error('Error parsing stored products, resetting to seed', e);
    return SEED_PRODUCTS;
  }
}

export function saveProducts(products: Product[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

export function getCategories(products: Product[]): string[] {
  const categories = products.map(p => p.category);
  return ['All', ...Array.from(new Set(categories))];
}
