import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

const products = [
  {
    title: "Classic Blue Denim Shirt",
    slug: "classic-blue-denim-shirt",
    short_desc: "Timeless denim shirt perfect for casual wear",
    long_desc: "Made from premium denim fabric with a comfortable fit. Features button-down collar, chest pockets, and a relaxed silhouette. Perfect for layering or wearing on its own.",
    category: "shirts",
    base_price: 49.99,
    images: [
      "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    rating: 4.5,
    variants: [
      { color: "Blue", size: "M", price: 49.99, stock: 30, sku: "SHIRT-DENIM-BL-M" },
      { color: "Blue", size: "L", price: 49.99, stock: 25, sku: "SHIRT-DENIM-BL-L" },
      { color: "Blue", size: "XL", price: 54.99, stock: 15, sku: "SHIRT-DENIM-BL-XL" }
    ]
  },
  {
    title: "White Cotton Oxford Shirt",
    slug: "white-cotton-oxford-shirt",
    short_desc: "Crisp white oxford perfect for any occasion",
    long_desc: "Premium 100% cotton oxford weave. Button-down collar, long sleeves with adjustable cuffs. Ideal for both casual and formal settings.",
    category: "shirts",
    base_price: 39.99,
    images: [
      "https://images.pexels.com/photos/1020585/pexels-photo-1020585.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    rating: 4.8,
    variants: [
      { color: "White", size: "S", price: 39.99, stock: 20, sku: "SHIRT-OXF-WH-S" },
      { color: "White", size: "M", price: 39.99, stock: 30, sku: "SHIRT-OXF-WH-M" },
      { color: "White", size: "L", price: 39.99, stock: 25, sku: "SHIRT-OXF-WH-L" },
      { color: "White", size: "XL", price: 44.99, stock: 15, sku: "SHIRT-OXF-WH-XL" }
    ]
  },
  {
    title: "Black Polo Shirt",
    slug: "black-polo-shirt",
    short_desc: "Classic polo with modern fit",
    long_desc: "Breathable pique cotton polo shirt. Features ribbed collar and cuffs, three-button placket. Available in multiple sizes.",
    category: "shirts",
    base_price: 34.99,
    images: [
      "https://images.pexels.com/photos/2220316/pexels-photo-2220316.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    rating: 4.3,
    variants: [
      { color: "Black", size: "M", price: 34.99, stock: 40, sku: "POLO-BLK-M" },
      { color: "Black", size: "L", price: 34.99, stock: 35, sku: "POLO-BLK-L" },
      { color: "Black", size: "XL", price: 39.99, stock: 20, sku: "POLO-BLK-XL" }
    ]
  },
  {
    title: "Slim Fit Chino Pants - Khaki",
    slug: "slim-fit-chino-pants-khaki",
    short_desc: "Modern slim fit chinos in classic khaki",
    long_desc: "Tailored slim fit design with stretch fabric for comfort. Features side pockets, back welt pockets, and belt loops. Perfect for smart casual looks.",
    category: "pants",
    base_price: 59.99,
    images: [
      "https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    rating: 4.6,
    variants: [
      { color: "Khaki", size: "30", price: 59.99, stock: 25, sku: "PANT-CHINO-KH-30" },
      { color: "Khaki", size: "32", price: 59.99, stock: 30, sku: "PANT-CHINO-KH-32" },
      { color: "Khaki", size: "34", price: 59.99, stock: 25, sku: "PANT-CHINO-KH-34" },
      { color: "Khaki", size: "36", price: 64.99, stock: 15, sku: "PANT-CHINO-KH-36" }
    ]
  },
  {
    title: "Classic Blue Jeans",
    slug: "classic-blue-jeans",
    short_desc: "Timeless straight leg denim jeans",
    long_desc: "Made from durable denim with a comfortable straight leg fit. Features classic five-pocket styling and riveted stress points. Pre-washed for softness.",
    category: "pants",
    base_price: 69.99,
    images: [
      "https://images.pexels.com/photos/1895943/pexels-photo-1895943.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    rating: 4.7,
    variants: [
      { color: "Blue", size: "30", price: 69.99, stock: 20, sku: "JEANS-BL-30" },
      { color: "Blue", size: "32", price: 69.99, stock: 35, sku: "JEANS-BL-32" },
      { color: "Blue", size: "34", price: 69.99, stock: 30, sku: "JEANS-BL-34" },
      { color: "Blue", size: "36", price: 74.99, stock: 15, sku: "JEANS-BL-36" }
    ]
  },
  {
    title: "Black Dress Pants",
    slug: "black-dress-pants",
    short_desc: "Formal dress pants for professional settings",
    long_desc: "Tailored wool-blend dress pants with a flat front design. Features hidden side zipper, belt loops, and a refined finish. Perfect for office or formal events.",
    category: "pants",
    base_price: 79.99,
    images: [
      "https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    rating: 4.5,
    variants: [
      { color: "Black", size: "30", price: 79.99, stock: 15, sku: "PANT-DRESS-BLK-30" },
      { color: "Black", size: "32", price: 79.99, stock: 20, sku: "PANT-DRESS-BLK-32" },
      { color: "Black", size: "34", price: 79.99, stock: 18, sku: "PANT-DRESS-BLK-34" }
    ]
  },
  {
    title: "Floral Summer Dress",
    slug: "floral-summer-dress",
    short_desc: "Light and breezy floral print dress",
    long_desc: "Beautiful floral pattern on lightweight cotton fabric. Features adjustable straps, elastic waist, and flowing silhouette. Perfect for summer days and casual outings.",
    category: "dresses",
    base_price: 54.99,
    images: [
      "https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    rating: 4.8,
    variants: [
      { color: "Floral", size: "S", price: 54.99, stock: 25, sku: "DRESS-FLORAL-S" },
      { color: "Floral", size: "M", price: 54.99, stock: 30, sku: "DRESS-FLORAL-M" },
      { color: "Floral", size: "L", price: 54.99, stock: 20, sku: "DRESS-FLORAL-L" }
    ]
  },
  {
    title: "Black Evening Dress",
    slug: "black-evening-dress",
    short_desc: "Elegant black dress for special occasions",
    long_desc: "Sophisticated knee-length dress in luxurious fabric. Features fitted bodice, elegant neckline, and flattering silhouette. Ideal for evening events and formal occasions.",
    category: "dresses",
    base_price: 89.99,
    images: [
      "https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    rating: 4.9,
    variants: [
      { color: "Black", size: "S", price: 89.99, stock: 15, sku: "DRESS-EVE-BLK-S" },
      { color: "Black", size: "M", price: 89.99, stock: 20, sku: "DRESS-EVE-BLK-M" },
      { color: "Black", size: "L", price: 89.99, stock: 12, sku: "DRESS-EVE-BLK-L" }
    ]
  },
  {
    title: "Red Maxi Dress",
    slug: "red-maxi-dress",
    short_desc: "Flowing maxi dress in vibrant red",
    long_desc: "Full-length maxi dress with comfortable jersey fabric. Features empire waist, sleeveless design, and vibrant red color. Perfect for casual elegance.",
    category: "dresses",
    base_price: 64.99,
    images: [
      "https://images.pexels.com/photos/1426718/pexels-photo-1426718.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    rating: 4.4,
    variants: [
      { color: "Red", size: "S", price: 64.99, stock: 20, sku: "DRESS-MAXI-RED-S" },
      { color: "Red", size: "M", price: 64.99, stock: 25, sku: "DRESS-MAXI-RED-M" },
      { color: "Red", size: "L", price: 64.99, stock: 18, sku: "DRESS-MAXI-RED-L" }
    ]
  },
  {
    title: "White Running Shoes",
    slug: "white-running-shoes",
    short_desc: "Lightweight running shoes for daily training",
    long_desc: "Premium athletic shoes with breathable mesh upper and cushioned sole. Features reinforced heel counter and flexible forefoot. Designed for comfort during long runs.",
    category: "shoes",
    base_price: 89.99,
    images: [
      "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    rating: 4.7,
    variants: [
      { color: "White", size: "8", price: 89.99, stock: 20, sku: "SHOE-RUN-WH-8" },
      { color: "White", size: "9", price: 89.99, stock: 25, sku: "SHOE-RUN-WH-9" },
      { color: "White", size: "10", price: 89.99, stock: 30, sku: "SHOE-RUN-WH-10" },
      { color: "White", size: "11", price: 94.99, stock: 15, sku: "SHOE-RUN-WH-11" }
    ]
  },
  {
    title: "Black Leather Boots",
    slug: "black-leather-boots",
    short_desc: "Classic leather ankle boots",
    long_desc: "Genuine leather boots with sturdy construction. Features side zipper for easy wear, cushioned insole, and durable rubber sole. Perfect for all-season wear.",
    category: "shoes",
    base_price: 129.99,
    images: [
      "https://images.pexels.com/photos/1927260/pexels-photo-1927260.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    rating: 4.8,
    variants: [
      { color: "Black", size: "8", price: 129.99, stock: 15, sku: "BOOT-LEATH-BLK-8" },
      { color: "Black", size: "9", price: 129.99, stock: 20, sku: "BOOT-LEATH-BLK-9" },
      { color: "Black", size: "10", price: 129.99, stock: 18, sku: "BOOT-LEATH-BLK-10" }
    ]
  },
  {
    title: "Brown Canvas Sneakers",
    slug: "brown-canvas-sneakers",
    short_desc: "Casual canvas sneakers for everyday wear",
    long_desc: "Classic low-top sneakers with breathable canvas upper. Features cushioned insole, lace-up closure, and flexible rubber sole. Perfect for casual outfits.",
    category: "shoes",
    base_price: 44.99,
    images: [
      "https://images.pexels.com/photos/1476209/pexels-photo-1476209.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    rating: 4.5,
    variants: [
      { color: "Brown", size: "8", price: 44.99, stock: 30, sku: "SNEAK-CAN-BR-8" },
      { color: "Brown", size: "9", price: 44.99, stock: 35, sku: "SNEAK-CAN-BR-9" },
      { color: "Brown", size: "10", price: 44.99, stock: 30, sku: "SNEAK-CAN-BR-10" }
    ]
  },
  {
    title: "Blue Formal Oxfords",
    slug: "blue-formal-oxfords",
    short_desc: "Elegant oxford shoes for formal occasions",
    long_desc: "Premium leather oxford shoes with classic lace-up design. Features cushioned footbed, breathable lining, and polished finish. Perfect for business and formal events.",
    category: "shoes",
    base_price: 109.99,
    images: [
      "https://images.pexels.com/photos/267320/pexels-photo-267320.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    rating: 4.6,
    variants: [
      { color: "Blue", size: "8", price: 109.99, stock: 12, sku: "OXF-FORM-BL-8" },
      { color: "Blue", size: "9", price: 109.99, stock: 15, sku: "OXF-FORM-BL-9" },
      { color: "Blue", size: "10", price: 109.99, stock: 10, sku: "OXF-FORM-BL-10" }
    ]
  },
  {
    title: "Grey Memory Foam Slippers",
    slug: "grey-memory-foam-slippers",
    short_desc: "Comfortable indoor slippers with memory foam",
    long_desc: "Plush slippers with premium memory foam insole. Features soft fleece lining, non-slip rubber sole, and easy slip-on design. Perfect for relaxation at home.",
    category: "slippers",
    base_price: 24.99,
    images: [
      "https://images.pexels.com/photos/5699505/pexels-photo-5699505.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    rating: 4.7,
    variants: [
      { color: "Grey", size: "M", price: 24.99, stock: 40, sku: "SLIP-MEM-GR-M" },
      { color: "Grey", size: "L", price: 24.99, stock: 35, sku: "SLIP-MEM-GR-L" },
      { color: "Grey", size: "XL", price: 24.99, stock: 25, sku: "SLIP-MEM-GR-XL" }
    ]
  },
  {
    title: "Brown Leather Sandals",
    slug: "brown-leather-sandals",
    short_desc: "Classic leather sandals for summer",
    long_desc: "Genuine leather sandals with adjustable straps. Features contoured footbed, durable construction, and timeless brown color. Ideal for warm weather.",
    category: "slippers",
    base_price: 39.99,
    images: [
      "https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    rating: 4.5,
    variants: [
      { color: "Brown", size: "8", price: 39.99, stock: 25, sku: "SAND-LEATH-BR-8" },
      { color: "Brown", size: "9", price: 39.99, stock: 30, sku: "SAND-LEATH-BR-9" },
      { color: "Brown", size: "10", price: 39.99, stock: 20, sku: "SAND-LEATH-BR-10" }
    ]
  },
  {
    title: "Black Flip Flops",
    slug: "black-flip-flops",
    short_desc: "Basic flip flops for beach and pool",
    long_desc: "Simple and durable flip flops with rubber sole. Features comfortable toe post and lightweight design. Perfect for beach, pool, or casual wear.",
    category: "slippers",
    base_price: 14.99,
    images: [
      "https://images.pexels.com/photos/1476209/pexels-photo-1476209.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    rating: 4.2,
    variants: [
      { color: "Black", size: "M", price: 14.99, stock: 50, sku: "FLIP-BLK-M" },
      { color: "Black", size: "L", price: 14.99, stock: 45, sku: "FLIP-BLK-L" },
      { color: "Black", size: "XL", price: 14.99, stock: 30, sku: "FLIP-BLK-XL" }
    ]
  },
  {
    title: "Navy Blue Fleece Shirt",
    slug: "navy-blue-fleece-shirt",
    short_desc: "Warm fleece shirt for cold weather",
    long_desc: "Soft fleece material with full zip closure. Features side pockets, elastic cuffs, and comfortable fit. Perfect for layering in cold weather.",
    category: "shirts",
    base_price: 44.99,
    images: [
      "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    rating: 4.6,
    variants: [
      { color: "Navy", size: "M", price: 44.99, stock: 30, sku: "SHIRT-FLEECE-NAV-M" },
      { color: "Navy", size: "L", price: 44.99, stock: 25, sku: "SHIRT-FLEECE-NAV-L" },
      { color: "Navy", size: "XL", price: 49.99, stock: 20, sku: "SHIRT-FLEECE-NAV-XL" }
    ]
  },
  {
    title: "Green Cargo Pants",
    slug: "green-cargo-pants",
    short_desc: "Utility cargo pants with multiple pockets",
    long_desc: "Durable cotton blend cargo pants with side cargo pockets. Features relaxed fit, reinforced stitching, and utility design. Great for outdoor activities.",
    category: "pants",
    base_price: 54.99,
    images: [
      "https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    rating: 4.4,
    variants: [
      { color: "Green", size: "30", price: 54.99, stock: 25, sku: "PANT-CARGO-GR-30" },
      { color: "Green", size: "32", price: 54.99, stock: 30, sku: "PANT-CARGO-GR-32" },
      { color: "Green", size: "34", price: 54.99, stock: 20, sku: "PANT-CARGO-GR-34" }
    ]
  },
  {
    title: "Blue Denim Midi Dress",
    slug: "blue-denim-midi-dress",
    short_desc: "Casual denim dress with button front",
    long_desc: "Classic denim midi dress with button-down front. Features collared neckline, belt loops, and side pockets. Versatile style for day or night.",
    category: "dresses",
    base_price: 69.99,
    images: [
      "https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    rating: 4.7,
    variants: [
      { color: "Blue", size: "S", price: 69.99, stock: 20, sku: "DRESS-DENIM-BL-S" },
      { color: "Blue", size: "M", price: 69.99, stock: 25, sku: "DRESS-DENIM-BL-M" },
      { color: "Blue", size: "L", price: 69.99, stock: 15, sku: "DRESS-DENIM-BL-L" }
    ]
  },
  {
    title: "Red Athletic Running Shoes",
    slug: "red-athletic-running-shoes",
    short_desc: "High-performance running shoes",
    long_desc: "Advanced running shoes with responsive cushioning. Features breathable mesh, supportive midsole, and durable outsole. Designed for serious runners.",
    category: "shoes",
    base_price: 119.99,
    images: [
      "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    rating: 4.9,
    variants: [
      { color: "Red", size: "8", price: 119.99, stock: 15, sku: "SHOE-ATH-RED-8" },
      { color: "Red", size: "9", price: 119.99, stock: 20, sku: "SHOE-ATH-RED-9" },
      { color: "Red", size: "10", price: 119.99, stock: 18, sku: "SHOE-ATH-RED-10" }
    ]
  },
  {
    title: "Beige House Slippers",
    slug: "beige-house-slippers",
    short_desc: "Cozy house slippers with soft lining",
    long_desc: "Ultra-soft house slippers with plush interior. Features cushioned footbed, warm lining, and anti-slip sole. Perfect for lounging at home.",
    category: "slippers",
    base_price: 29.99,
    images: [
      "https://images.pexels.com/photos/5699505/pexels-photo-5699505.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    rating: 4.6,
    variants: [
      { color: "Beige", size: "M", price: 29.99, stock: 30, sku: "SLIP-HOUSE-BG-M" },
      { color: "Beige", size: "L", price: 29.99, stock: 25, sku: "SLIP-HOUSE-BG-L" },
      { color: "Beige", size: "XL", price: 29.99, stock: 20, sku: "SLIP-HOUSE-BG-XL" }
    ]
  }
];

async function seedDatabase() {
  console.log('Starting database seed...');

  for (const productData of products) {
    const { variants, ...productInfo } = productData;

    console.log(`Inserting product: ${productInfo.title}`);
    const { data: product, error: productError } = await supabase
      .from('products')
      .insert([productInfo])
      .select()
      .single();

    if (productError) {
      console.error(`Error inserting product ${productInfo.title}:`, productError);
      continue;
    }

    console.log(`Inserting ${variants.length} variants for ${productInfo.title}`);
    const variantsWithProductId = variants.map(v => ({
      ...v,
      product_id: product.id
    }));

    const { error: variantsError } = await supabase
      .from('variants')
      .insert(variantsWithProductId);

    if (variantsError) {
      console.error(`Error inserting variants for ${productInfo.title}:`, variantsError);
    } else {
      console.log(`Successfully added ${productInfo.title} with ${variants.length} variants`);
    }
  }

  console.log('Database seeding completed!');
}

seedDatabase().catch(console.error);
