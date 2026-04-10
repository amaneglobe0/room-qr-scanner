export const CATEGORIES = [
  { id: "beverages", name: "Beverages", emoji: "☕",
    bg: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=70" },
  { id: "breakfast", name: "Breakfast", emoji: "🍳",
    bg: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=600&q=70" },
  { id: "lunch",     name: "Lunch",     emoji: "🥗",
    bg: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=70" },
  { id: "snacks",    name: "Snacks",    emoji: "🍟",
    bg: "https://images.unsplash.com/photo-1554244933-d876deb6b2ff?w=600&q=70" },
  { id: "desserts",  name: "Desserts",  emoji: "🍮",
    bg: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=70" },
  { id: "drinks",    name: "Drinks",    emoji: "🍹",
    bg: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=70" },
];

export const MENU_DATA = {
  beverages: [
    { id:"bv1", name:"Artisan Cappuccino",  price:8.50,  emoji:"☕",
      desc:"Freshly brewed espresso with velvety steamed milk and a dusting of cocoa.",
      img:"https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=200&q=70", veg:true },
    { id:"bv2", name:"Fresh Orange Juice",  price:6.00,  emoji:"🍊",
      desc:"100% freshly squeezed oranges, served chilled.",
      img:"https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=200&q=70", veg:true },
    { id:"bv3", name:"Masala Chai",         price:3.50,  emoji:"🍵",
      desc:"Spiced Indian tea with ginger, cardamom & cinnamon.",
      img:"https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?w=200&q=70", veg:true },
    { id:"bv4", name:"Mango Lassi",         price:5.00,  emoji:"🥛",
      desc:"Chilled yoghurt smoothie blended with fresh Alphonso mango.",
      img:"https://images.unsplash.com/photo-1571091655789-405eb7a3a3a8?w=200&q=70", veg:true },
    { id:"bv5", name:"Green Detox Juice",   price:7.00,  emoji:"🥤",
      desc:"Spinach, cucumber, apple & lemon — cold pressed daily.",
      img:"https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=200&q=70", veg:true },
  ],
  breakfast: [
    { id:"b1", name:"Masala Omelette",    price:5.50, emoji:"🍳",
      desc:"Fluffy eggs with onion, tomato, green chilli & fresh coriander.",
      img:"https://images.unsplash.com/photo-1510693206972-df098062cb71?w=200&q=70", veg:false },
    { id:"b2", name:"Aloo Paratha",       price:4.00, emoji:"🫓",
      desc:"Whole-wheat flatbread stuffed with spiced potato, served with butter & pickle.",
      img:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&q=70", veg:true },
    { id:"b3", name:"Pancakes & Maple",   price:7.00, emoji:"🥞",
      desc:"Fluffy buttermilk pancakes with warm maple syrup & fresh berries.",
      img:"https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=200&q=70", veg:true },
    { id:"b4", name:"English Breakfast",  price:12.00,emoji:"🍽️",
      desc:"Two eggs, grilled tomato, mushrooms, baked beans, sausage & toast.",
      img:"https://images.unsplash.com/photo-1525351484163-7529414344d8?w=200&q=70", veg:false },
    { id:"b5", name:"Fresh Fruit Bowl",   price:5.50, emoji:"🍇",
      desc:"Seasonal fruits with honey drizzle and a sprig of mint.",
      img:"https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=200&q=70", veg:true },
    { id:"b6", name:"Idli Sambar",        price:3.50, emoji:"🍚",
      desc:"Steamed rice cakes served with sambar & two chutneys.",
      img:"https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=200&q=70", veg:true },
  ],
  lunch: [
    { id:"l1", name:"Dal Makhani",         price:8.00, emoji:"🍲",
      desc:"Slow-cooked black lentils simmered overnight in a rich tomato & cream gravy.",
      img:"https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200&q=70", veg:true },
    { id:"l2", name:"Chicken Biryani",     price:14.00,emoji:"🍛",
      desc:"Aromatic basmati rice layered with tender chicken & saffron.",
      img:"https://images.unsplash.com/photo-1563379091339-03246963d5e8?w=200&q=70", veg:false },
    { id:"l3", name:"Veg Thali",           price:10.00,emoji:"🍱",
      desc:"Assorted Indian bread, two sabzis, dal, rice, pickle & dessert.",
      img:"https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200&q=70", veg:true },
    { id:"l4", name:"Pasta Arrabbiata",    price:9.00, emoji:"🍝",
      desc:"Penne in a fiery tomato & garlic sauce, finished with fresh basil.",
      img:"https://images.unsplash.com/photo-1598866594230-a7c12756260f?w=200&q=70", veg:true },
    { id:"l5", name:"Grilled Fish",        price:16.00,emoji:"🐟",
      desc:"Catch of the day marinated with lemon & herbs, grilled to perfection.",
      img:"https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=200&q=70", veg:false },
    { id:"l6", name:"Paneer Butter Masala",price:9.50, emoji:"🧀",
      desc:"Soft cottage cheese cubes in a velvety tomato, cashew & cream gravy.",
      img:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200&q=70", veg:true },
  ],
  snacks: [
    { id:"sn1", name:"Samosa (2 pcs)",    price:3.00, emoji:"🥟",
      desc:"Crispy pastry filled with spiced potato & peas, served with mint chutney.",
      img:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200&q=70", veg:true },
    { id:"sn2", name:"French Fries",      price:4.50, emoji:"🍟",
      desc:"Golden crispy fries tossed in sea salt, served with ketchup & mayo.",
      img:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=200&q=70", veg:true },
    { id:"sn3", name:"Chicken Wings",     price:10.00,emoji:"🍗",
      desc:"Juicy wings in smoky BBQ or buffalo sauce, with blue cheese dip.",
      img:"https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=200&q=70", veg:false },
    { id:"sn4", name:"Nachos & Salsa",   price:6.00, emoji:"🫔",
      desc:"Tortilla chips with fresh pico de gallo, guacamole & sour cream.",
      img:"https://images.unsplash.com/photo-1604909052743-94e838986d24?w=200&q=70", veg:true },
  ],
  desserts: [
    { id:"d1", name:"Gulab Jamun",         price:4.00, emoji:"🍮",
      desc:"Soft milk-solid dumplings soaked in rose & cardamom sugar syrup.",
      img:"https://images.unsplash.com/photo-1601303516534-a7f96b74c1a4?w=200&q=70", veg:true },
    { id:"d2", name:"Chocolate Lava Cake", price:8.00, emoji:"🍫",
      desc:"Warm chocolate cake with a gooey molten centre & vanilla ice cream.",
      img:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=200&q=70", veg:true },
    { id:"d3", name:"Ice Cream (2 scoops)",price:5.00, emoji:"🍦",
      desc:"Choose from vanilla, Belgian chocolate or strawberry.",
      img:"https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=200&q=70", veg:true },
    { id:"d4", name:"Kulfi",               price:4.50, emoji:"🍧",
      desc:"Traditional Indian ice cream — mango, pistachio or rose flavour.",
      img:"https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=200&q=70", veg:true },
  ],
  drinks: [
    { id:"dr1", name:"Virgin Mojito",      price:6.00, emoji:"🍹",
      desc:"Sparkling lime, fresh mint & sugar — perfectly balanced & refreshing.",
      img:"https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=200&q=70", veg:true },
    { id:"dr2", name:"Blue Lagoon",        price:6.50, emoji:"🧊",
      desc:"Blue curaçao syrup, lemonade & a splash of grenadine.",
      img:"https://images.unsplash.com/photo-1544145945-f90425340c7e?w=200&q=70", veg:true },
    { id:"dr3", name:"Watermelon Cooler",  price:5.50, emoji:"🍉",
      desc:"Fresh watermelon blended with lime juice & mint leaves.",
      img:"https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=200&q=70", veg:true },
    { id:"dr4", name:"Classic Lemonade",   price:4.00, emoji:"🍋",
      desc:"Hand-squeezed lemons, cane sugar & still water — simple & perfect.",
      img:"https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=200&q=70", veg:true },
  ],
};

export const ROOM_SERVICE_TYPES = [
  "Extra Towels","Bottled Water","Iron & Board",
  "Wake-up Call","Newspaper","Cab Booking","Doctor on Call","Other",
];

export const COMPLAINT_TYPES = [
  "Air Conditioning",
  "Television",
  "WiFi Connectivity",
  "Bathroom Issue",
  "Other",
];


export const SPA_SERVICES = [
  "Massage Therapies",
  "Facial Treatments",
  "Body Treatments",
  "Hydrotherapy",
  "Manicure & Pedicure",
  "Wellness Programs",
];

export const HOUSEKEEPING_SERVICE_TYPES = [
  "Room Cleaning",
  "Bed Linen Change",
  "Towel Replacement",
  "Bathroom Cleaning",
  "Trash Removal",
  "Laundry Pick-up",
  "Ironing Service",
  "Mini-Bar Refill",
  "Room Amenities Refill",
  "Turn-Down Service",
  "Deep Cleaning",
  "Other",
];

export const TRANSPORT_SERVICES_TYPES = [
  {
    id: "airport_pickup",
    label: "Airport Pickup",
    description: "Private transfer from the airport to the hotel with a professional driver. Comfortable vehicles provided.",
    coverage: "Up to 50 km from airport",
    rules: "Please provide flight details and arrival time at least 24 hours in advance."
  },
  {
    id: "airport_dropoff",
    label: "Airport Drop-off",
    description: "Safe and punctual transfer from hotel to airport. Assistance with luggage included.",
    coverage: "Up to 50 km to airport",
    rules: "Confirm your departure time at least 12 hours before check-out."
  },
  {
    id: "hotel_shuttle",
    label: "Hotel Shuttle Service",
    description: "Scheduled shuttle service to key attractions, shopping centers, and business districts.",
    coverage: "Within 10 km radius of hotel",
    rules: "Shuttle schedule is fixed. Reservations required for groups."
  },
  {
    id: "city_tours",
    label: "City Tours / Sightseeing",
    description: "Guided or self-guided city tours with pick-up and drop-off. Flexible itinerary based on guest preference.",
    coverage: "Up to 100 km per tour",
    rules: "Advance booking recommended. Additional fees may apply for extended routes."
  },
  {
    id: "car_rental",
    label: "Car Rental / Chauffeur Service",
    description: "Rent a vehicle with or without a professional driver. Ideal for personal or business travel.",
    coverage: "Flexible, based on booking",
    rules: "Driver license and ID required. Fuel charges extra. Overnight charges may apply."
  },
  {
    id: "train_bus_transfers",
    label: "Train / Bus Station Transfers",
    description: "Pick-up and drop-off services to nearby train or bus stations for convenient travel.",
    coverage: "Within 50 km of hotel",
    rules: "Provide train/bus arrival or departure details. Service subject to traffic conditions."
  },
  {
    id: "limousine_vip",
    label: "Limousine / VIP Transfers",
    description: "Luxury vehicles for VIP transfers or special events. Includes professional chauffeur and amenities.",
    coverage: "Up to 50 km per trip",
    rules: "Reservation required at least 24 hours in advance. Premium charges apply."
  },
  {
    id: "taxi_booking",
    label: "Taxi Booking",
    description: "On-demand taxi arrangement for local travel and errands.",
    coverage: "City limits",
    rules: "Charges based on local taxi rates. Booking confirmation required."
  },
  {
    id: "special_event_transport",
    label: "Special Event Transportation",
    description: "Transport arrangements for weddings, conferences, or group events. Customized vehicles available.",
    coverage: "Flexible, based on event",
    rules: "Advance notice required. Cost may vary depending on vehicle type and distance."
  },
  {
    id: "other",
    label: "Other",
    description: "Any special transportation request not listed above.",
    coverage: "As requested",
    rules: "Please provide full details of your requirement for confirmation."
  },
];
