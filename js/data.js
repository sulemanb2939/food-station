// data.js - Menu Items Data Database

const menuCategories = [
    "All",
    "Burgers",
    "Chicken Pieces",
    "Wings",
    "Fries",
    "Pasta",
    "Sandwich",
    "Wraps",
    "Shawarma",
    "Nuggets",
    "Paratha Rolls",
    "Cold Drinks",
    "Side Orders"
];

const menuItems = [
    {
        id: "m1",
        name: "Classic Zinger Burger",
        price: 450,
        category: "Burgers",
        desc: "Crispy fried chicken breast, mayo, iceberg lettuce in a sesame bun.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "m2",
        name: "Double Beef Patty Burger",
        price: 650,
        category: "Burgers",
        desc: "Two juicy beef patties with double cheese and secret sauce.",
        image: "https://images.unsplash.com/photo-1586816001966-79b736744398?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "m3",
        name: "Crispy Fried Chicken (2pcs)",
        price: 350,
        category: "Chicken Pieces",
        desc: "Two pieces of our signature secret recipe fried chicken.",
        image: "images/fried-chicken.png"
    },
    {
        id: "m4",
        name: "Hot Wings (6pcs)",
        price: 280,
        category: "Wings",
        desc: "Spicy and crunchy coated chicken wings.",
        image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "m5",
        name: "Loaded Cheese Fries",
        price: 300,
        category: "Fries",
        desc: "Golden fries topped with melted cheese sauce and jalapenos.",
        image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "m6",
        name: "Alfredo Pasta",
        price: 550,
        category: "Pasta",
        desc: "Creamy fettuccine pasta with grilled chicken slices.",
        image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "m7",
        name: "Club Sandwich",
        price: 400,
        category: "Sandwich",
        desc: "Triple decker sandwich with chicken, egg, and cheese. Served with fries.",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "m8",
        name: "Chicken Wrap",
        price: 350,
        category: "Wraps",
        desc: "Grilled fajita chicken wrapped in toasted tortilla with veggies.",
        image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "m9",
        name: "Chicken Arabic Shawarma",
        price: 250,
        category: "Shawarma",
        desc: "Authentic flatbread shawarma with garlic sauce.",
        image: "images/shawarma.png"
    },
    {
        id: "m10",
        name: "Crispy Chicken Nuggets (6pcs)",
        price: 250,
        category: "Nuggets",
        desc: "Juicy on the inside, crispy on the outside.",
        image: "https://images.unsplash.com/photo-1562967914-01efa7e87832?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "m11",
        name: "Zinger Paratha Roll",
        price: 300,
        category: "Paratha Rolls",
        desc: "Crispy chicken strips rolled in a golden paratha with mayo.",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
        id: "m12",
        name: "Mint Margarita",
        price: 180,
        category: "Cold Drinks",
        desc: "Refreshing blend of mint, lemon, and ice.",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    }
];

const hotDeals = [
    {
        id: "d1",
        name: "Family Combo 1",
        price: 1499,
        desc: "4 Zinger Burgers, 2 Regular Fries, 1.5L Drink",
        image: "images/family-combo-1.png"
    },
    {
        id: "d2",
        name: "Midnight Deal",
        price: 699,
        desc: "1 Double Pattie Beef Burger, 1 Regular Fries, 2 Hot Wings, 1 Reg Drink",
        image: "images/midnight-deal.png"
    }
];
