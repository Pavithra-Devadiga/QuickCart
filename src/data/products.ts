export interface Product {
  id: string;
  name: string;
  category: 'audio' | 'gaming' | 'computing' | 'wearables';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  images: string[];
  description: string;
  features: string[];
  specs: Record<string, string>;
  colors: string[];
  inStock: boolean;
  popular?: boolean;
  featured?: boolean;
}

export const SHOP_INFO = {
  name: "QuickCart",
  owner: "Pavithra",
  email: "pavithra@quickcart.example.com",
  phone: "+1-800-PAVITHRA (728-4847)",
  address: "100 Innovation Way, Silicon Valley, CA",
  copyright: "Copyright 2026 © Pavithra. All Rights Reserved."
};

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Sony WH-1000XM5 Wireless Headphones",
    category: "audio",
    price: 29990,
    originalPrice: 34990,
    rating: 4.9,
    reviewCount: 1240,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=600&q=80"
    ],
    description: "Industry-leading noise canceling wireless over-ear headphones with Auto NC Optimizer, crystal clear hands-free calling, and Alexa voice control.",
    features: [
      "Industry-leading Active Noise Cancellation (ANC)",
      "Up to 30-hour battery life with quick charging (3 min for 3 hours)",
      "Crystal clear hands-free calling with 4 beamforming microphones",
      "Multipoint connection allows you to switch between devices quickly",
      "Sleek, lightweight design with soft fit leather for maximum comfort"
    ],
    specs: {
      "Driver Unit": "30mm, Dome type",
      "Frequency Response": "4Hz-40,000Hz",
      "Bluetooth Version": "5.2",
      "Battery Life": "Up to 30 Hours (ANC ON), 38 Hours (ANC OFF)",
      "Weight": "250g"
    },
    colors: ["#1e1e1e", "#e3dbd3", "#2a3644"],
    inStock: true,
    popular: true,
    featured: true
  },
  {
    id: "2",
    name: "PlayStation 5 Console (Slim/Pro Edition)",
    category: "gaming",
    price: 49990,
    originalPrice: 54990,
    rating: 4.8,
    reviewCount: 3820,
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80"
    ],
    description: "Experience lightning-fast loading with an ultra-high-speed SSD, deeper immersion with support for haptic feedback, adaptive triggers, and 3D Audio, and an all-new generation of incredible PlayStation games.",
    features: [
      "Ultra-High Speed SSD for near-instant loading times",
      "Haptic feedback & Adaptive triggers on DualSense controller",
      "4K-TV Gaming at up to 120 FPS output",
      "Tempest 3D AudioTech for immersive environments",
      "Ray Tracing support for breathtaking realism"
    ],
    specs: {
      "CPU": "8x Cores @ 3.5 GHz Custom Zen 2",
      "GPU": "10.3 TFLOPS, Custom RDNA 2",
      "Memory": "16GB GDDR6",
      "Storage": "1TB Custom NVMe SSD",
      "Video Output": "Support for 4K 120Hz TVs, 8K TVs, VRR"
    },
    colors: ["#ffffff", "#1e1e1e", "#ef4444"],
    inStock: true,
    popular: true,
    featured: true
  },
  {
    id: "3",
    name: "Apple MacBook Pro 16\" (M3 Max, 36GB)",
    category: "computing",
    price: 249900,
    originalPrice: 299900,
    rating: 4.9,
    reviewCount: 450,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=600&q=80"
    ],
    description: "The MacBook Pro 16-inch blasts forward with M3 Max, an outrageously advanced chip that brings massive performance and capabilities for the most extreme workflows.",
    features: [
      "Apple M3 Max chip with 16‑core CPU and 40‑core GPU",
      "Up to 22 hours of battery life to keep you working on the go",
      "Liquid Retina XDR display with Extreme Dynamic Range",
      "1080p FaceTime HD camera, studio-quality three-mic array",
      "Six-speaker sound system with Spatial Audio support"
    ],
    specs: {
      "Chip": "Apple M3 Max Chip",
      "Memory": "36GB Unified Memory",
      "Storage": "1TB Superfast SSD",
      "Display": "16.2-inch Liquid Retina XDR",
      "Battery": "Up to 22 Hours"
    },
    colors: ["#1f2937", "#9ca3af"],
    inStock: true,
    popular: true,
    featured: true
  },
  {
    id: "4",
    name: "Bose QuietComfort Ultra Earbuds",
    category: "audio",
    price: 19990,
    originalPrice: 24990,
    rating: 4.7,
    reviewCount: 890,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?auto=format&fit=crop&w=600&q=80"
    ],
    description: "Bose QuietComfort Ultra Earbuds offer breakthrough spatialized audio, world-class noise cancellation, and CustomTune technology for sound shaped to you.",
    features: [
      "Bose Immersive Audio pushes boundary of spatialized sound",
      "CustomTune technology tailors sound to your ears' shape",
      "Quiet, Aware, and Immersion modes",
      "All-day comfort with 9 combinations of ear tips and stability bands",
      "Up to 6 hours play time (4 hours with Immersive Audio)"
    ],
    specs: {
      "Battery Life": "Up to 6 Hours (24 hours total with case)",
      "Noise Cancellation": "CustomTune World-Class ANC",
      "Connectivity": "Bluetooth 5.3",
      "Water Resistance": "IPX4 sweat and weather resistant"
    },
    colors: ["#000000", "#f3f4f6"],
    inStock: true,
    popular: false,
    featured: true
  },
  {
    id: "5",
    name: "Apple Watch Ultra 2 (GPS + Cellular)",
    category: "wearables",
    price: 89900,
    originalPrice: 94900,
    rating: 4.8,
    reviewCount: 310,
    image: "https://images.unsplash.com/photo-1517502884422-41eaaced0168?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1517502884422-41eaaced0168?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
    ],
    description: "The most rugged and capable Apple Watch. Built for outdoor adventures and supercharged workouts with a lightweight titanium case, extra-long battery life, and the brightest display ever.",
    features: [
      "Corrosion-resistant 49mm titanium case",
      "Brightest Always-On Retina display (3,000 nits peak)",
      "Up to 36 hours of normal battery life (72 hours in Low Power Mode)",
      "Precision dual-frequency GPS provides incredible accuracy",
      "Water resistant to 100 meters, recreational dive to 40 meters"
    ],
    specs: {
      "Case Size": "49mm Titanium",
      "Display": "Always-On Retina display (up to 3000 nits)",
      "Water Resistance": "100m (WR100)",
      "Sensor": "ECG, Blood Oxygen, Temperature sensing",
      "Connectivity": "LTE and UMTS (Cellular)"
    },
    colors: ["#d1d5db", "#f97316"],
    inStock: true,
    popular: true,
    featured: false
  },
  {
    id: "6",
    name: "Meta Quest 3 128GB VR Headset",
    category: "gaming",
    price: 49990,
    originalPrice: 54990,
    rating: 4.6,
    reviewCount: 520,
    image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=600&q=80"
    ],
    description: "Breakthrough mixed reality. Transform your home into an exciting new playground where virtual elements blend with your physical space.",
    features: [
      "Stunning high-fidelity graphics with Snapdragon XR2 Gen 2",
      "Passthrough in full-color mixed reality",
      "Infinite Display with 4K+ resolution (nearly 30% jump from Quest 2)",
      "3D Spatial Audio with enhanced clarity and bass",
      "Touch Plus controllers with TruTouch haptic feedback"
    ],
    specs: {
      "Processor": "Snapdragon XR2 Gen 2",
      "Resolution": "2064 x 2208 pixels per eye",
      "Refresh Rate": "90Hz, 120Hz support",
      "Tracking": "Inside-out tracking, 6 Degrees of Freedom",
      "Storage": "128GB"
    },
    colors: ["#ffffff"],
    inStock: true,
    popular: false,
    featured: false
  },
  {
    id: "7",
    name: "Samsung 49\" Odyssey Neo G9 Gaming Monitor",
    category: "computing",
    price: 129900,
    originalPrice: 149900,
    rating: 4.7,
    reviewCount: 380,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80"
    ],
    description: "The ultimate curved gaming monitor with Quantum Mini LED, Quantum HDR 2000, 240Hz refresh rate, 1ms response time, and Dual QHD resolution.",
    features: [
      "Quantum Matrix Technology with Mini LEDs for deeper blacks",
      "Dual QHD (5120x1440) resolution equal to two 27\" monitors side-by-side",
      "240Hz refresh rate and 1ms GtG response time",
      "1000R curvature matches the human eye arc for max immersion",
      "NVIDIA G-Sync compatible and AMD FreeSync Premium Pro"
    ],
    specs: {
      "Screen Size": "49 inches",
      "Panel Type": "VA Curved (1000R)",
      "Resolution": "5120 x 1440 Dual QHD",
      "Refresh Rate": "240Hz",
      "Brightness": "Typical 420 nits, Peak 2000 nits"
    },
    colors: ["#ffffff", "#000000"],
    inStock: true,
    popular: true,
    featured: false
  },
  {
    id: "8",
    name: "Garmin Fenix 7X Pro Sapphire Solar",
    category: "wearables",
    price: 79900,
    originalPrice: 84900,
    rating: 4.8,
    reviewCount: 220,
    image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
    ],
    description: "The ultimate multisport GPS smartwatch with solar charging, built-in LED flashlight, preloaded TopoActive maps, and up to 37 days of battery life.",
    features: [
      "Solar charged battery lasts up to 37 days in smartwatch mode",
      "Built-in multi-LED flashlight for low light utility",
      "Advanced training metrics and recovery tracking",
      "Multi-band GPS with SatIQ technology for pinpoint navigation accuracy",
      "Sapphire crystal lens for scratch-resistant endurance"
    ],
    specs: {
      "Battery Life": "Up to 28 days / 37 days with solar",
      "Display Size": "1.4 inches (MIP touch screen)",
      "GPS": "Multi-band, multi-GNSS",
      "Weight": "89g (case only: 64g)",
      "Water Rating": "10 ATM (100 meters)"
    },
    colors: ["#1e293b", "#0f172a"],
    inStock: false,
    popular: false,
    featured: false
  }
];
