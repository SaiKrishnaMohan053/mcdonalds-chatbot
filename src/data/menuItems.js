// src/data/menuItems.js
// McDonald's menu items data with multiple variants per item
const menuItems = [
  {
    name: "Apple Pie",
    variants: [
      {
        category: "Sweets & Treats",
        subCategory: "Pies",
        price: 1.59,
        calories: 230
      }
    ]
  },
  {
    name: "Bacon McDouble®",
    variants: [
      {
        category: "Burgers",
        subCategory: "Hamburger",
        price: 3.59,
        calories: 460
      }
    ]
  },
  {
    name: "Bacon Quarter Pounder® with Cheese",
    variants: [
      {
        category: "Burgers",
        subCategory: "Quarter Pounder® with Cheese",
        price: 5.59,
        calories: 630,
        mealPrice: 7.89,
        mealCaloriesRange: "950–1190"
      }
    ]
  },
  {
    name: "Caramel Sundae",
    variants: [
      {
        category: "Sweets & Treats",
        subCategory: "Sundaes",
        price: 2.39,
        calories: 330,
        available: false
      }
    ]
  },
  {
    name: "Cheeseburger",
    variants: [
      {
        category: "Burgers",
        subCategory: "Cheeseburger",
        price: 2.49,
        calories: 300,
        mealPrice: 7.29,
        mealCaloriesRange: "920–1160"
      },
      {
        category: "McValue",
        subCategory: "Eats",
        price: 2.49,
        calories: 300,
        mealPrice: 7.29,
        mealCaloriesRange: "920–1160"
      }
    ]
  },
  {
    name: "Chocolate Shake",
    variants: [
      {
        category: "Sweets & Treats",
        subCategory: "Shakes",
        price: 3.49,
        calories: 650,
        available: false
      }
    ]
  },
  {
    name: "Classic Big Mac® Pack",
    variants: [
      {
        category: "Shareables",
        subCategory: "Shareables",
        price: 17.99,
        calories: 0
      }
    ]
  },
  {
    name: "Classic Cheeseburger Pack",
    variants: [
      {
        category: "Shareables",
        subCategory: "Shareables",
        price: 12.99,
        calories: 0
      }
    ]
  },
  {
    name: "Creamy Chili McCrispy™ Strip Dip",
    variants: [
      {
        category: "Condiments",
        price: 0.29,
        calories: 110
      }
    ]
  },
  {
    name: "Creamy Ranch Sauce",
    variants: [
      {
        category: "Condiments",
        price: 0.00,
        calories: 110
      }
    ]
  },
  {
    name: "Double Bacon Quarter Pounder® with Cheese",
    variants: [
      {
        category: "Burgers",
        subCategory: "Quarter Pounder® with Cheese",
        price: 6.79,
        calories: 850,
        mealPrice: 8.99,
        mealCaloriesRange: "1220–1460"
      }
    ]
  },
  {
    name: "Double Cheeseburger",
    variants: [
      {
        category: "Burgers",
        subCategory: "Cheeseburger",
        price: 3.19,
        calories: 440
      },
      {
        category: "McValue",
        subCategory: "Buy One, Add One for $1",
        price: 3.19,
        calories: 440
      }
    ]
  },
  {
    name: "Double Filet-O-Fish®",
    variants: [
      {
        category: "Fish",
        price: 5.49,
        calories: 530,
        mealPrice: 9.69,
        mealCaloriesRange: "850–1090"
      }
    ]
  },
  {
    name: "Double Quarter Pounder® with Cheese",
    variants: [
      {
        category: "Burgers",
        subCategory: "Quarter Pounder® with Cheese",
        price: 6.19,
        calories: 740,
        mealPrice: 8.59,
        mealCaloriesRange: "1060–1300"
      }
    ]
  },
  {
    name: "Deluxe McCrispy™",
    variants: [
      {
        category: "Chicken",
        subCategory: "McCrispy™",
        price: 4.69,
        calories: 530,
        mealPrice: 7.29,
        mealCaloriesRange: "850–1090"
      }
    ]
  },
  {
    name: "Deluxe Spicy McCrispy™",
    variants: [
      {
        category: "Chicken",
        subCategory: "McCrispy™",
        price: 4.99,
        calories: 530,
        mealPrice: 7.49,
        mealCaloriesRange: "860–1100"
      }
    ]
  },
  {
    name: "French Fries",
    variants: [
      {
        category: "Fries",
        price: 2.79,
        calories: 320
      },
      {
        category: "McValue",
        subCategory: "Buy One, Add One for $1",
        price: 2.49,
        calories: 230
      }
    ]
  },
  {
    name: "4 Piece McCrispy™ Strips",
    variants: [
      {
        category: "Chicken",
        subCategory: "McCrispy™",
        price: 5.59,
        calories: 460,
        mealPrice: 8.79,
        mealCaloriesRange: "780–1080"
      }
    ]
  },
  {
    name: "3 Piece McCrispy™ Strips",
    variants: [
      {
        category: "Chicken",
        subCategory: "McCrispy™",
        price: 4.69,
        calories: 350,
        mealPrice: 7.89,
        mealCaloriesRange: "670–970"
      }
    ]
  },
  {
    name: "Hamburger",
    variants: [
      {
        category: "Burgers",
        subCategory: "Hamburger",
        price: 1.89,
        calories: 250
      }
    ]
  },
  {
    name: "Hot Fudge Sundae",
    variants: [
      {
        category: "Sweets & Treats",
        subCategory: "Sundaes",
        price: 2.39,
        calories: 330,
        available: false
      }
    ]
  },
  {
    name: "Hot 'N Spicy McChicken®",
    variants: [
      {
        category: "Chicken",
        subCategory: "McChicken®",
        price: 2.59,
        calories: 390,
        mealPrice: 5.49,
        mealCaloriesRange: "380–960"
      }
    ]
  },
  {
    name: "Honey Mustard",
    variants: [
      {
        category: "Condiments",
        price: 0.00,
        calories: 60
      }
    ]
  },
  {
    name: "Ketchup Packet",
    variants: [
      {
        category: "Condiments",
        price: 0.00,
        calories: 10
      }
    ]
  },
  {
    name: "McChicken®",
    variants: [
      {
        category: "Chicken",
        subCategory: "McChicken®",
        price: 2.29,
        calories: 390
      },
      {
        category: "McValue",
        subCategory: "Buy One, Add One for $1",
        price: 2.29,
        calories: 390
      }
    ]
  },
  {
    name: "McDouble®",
    variants: [
      {
        category: "Burgers",
        subCategory: "Hamburger",
        price: 2.99,
        calories: 390
      }
    ]
  },
  {
    name: "McFlurry® OREO®",
    variants: [
      {
        category: "Sweets & Treats",
        subCategory: "McFlurry",
        price: 4.29,
        calories: 410
      },
      {
        category: "McValue",
        subCategory: "Eats",
        price: 2.89,
        calories: 240,
        available: false
      }
    ]
  },
  {
    name: "McFlurry® M&M®",
    variants: [
      {
        category: "Sweets & Treats",
        subCategory: "McFlurry",
        price: 4.29,
        calories: 570
      },
      {
        category: "McValue",
        subCategory: "Eats",
        price: 2.89,
        calories: 340,
        available: false
      }
    ]
  },
  {
    name: "Plain Sundae",
    variants: [
      {
        category: "Sweets & Treats",
        subCategory: "Sundaes",
        price: 2.39,
        calories: 210,
        available: false
      }
    ]
  },
  {
    name: "Sweet N Sour Dipping Sauce",
    variants: [
      {
        category: "Condiments",
        price: 0.00,
        calories: 50
      }
    ]
  },
  {
    name: "Strawberry & Crème Pie",
    variants: [
      {
        category: "Sweets & Treats",
        subCategory: "Pies",
        price: 1.69,
        calories: 280
      }
    ]
  },
  {
    name: "Strawberry Shake",
    variants: [
      {
        category: "Sweets & Treats",
        subCategory: "Shakes",
        price: 3.49,
        calories: 600,
        available: false
      }
    ]
  },
  {
    name: "Vanilla Cone",
    variants: [
      {
        category: "Sweets & Treats",
        subCategory: "Cone",
        price: 1.79,
        calories: 200,
        available: false
      }
    ]
  },
  {
    name: "Vanilla Shake",
    variants: [
      {
        category: "Sweets & Treats",
        subCategory: "Shakes",
        price: 3.49,
        calories: 570,
        available: false
      }
    ]
  },
  {
    name: "13 Cookie Tote",
    variants: [
      {
        category: "Shareables",
        subCategory: "Shareables",
        price: 4.99,
        calories: 2160
      }
    ]
  },
  {
    name: "1 Cookie",
    variants: [
      {
        category: "Sweets & Treats",
        subCategory: "Cookies",
        price: 1.19,
        calories: 170
      }
    ]
  },
  {
    name: "2 Cookies",
    variants: [
      {
        category: "Sweets & Treats",
        subCategory: "Cookies",
        price: 1.39,
        calories: 330
      }
    ]
  },
  {
    name: "2 Apple Pies",
    variants: [
      {
        category: "Sweets & Treats",
        subCategory: "Pies",
        price: 2.79,
        calories: 470
      }
    ]
  },
  {
    name: "2 Strawberry and Crème Pie",
    variants: [
      {
        category: "Sweets & Treats",
        subCategory: "Pies",
        price: 2.99,
        calories: 570
      }
    ]
  },
  {
    name: "40 pc. Chicken McNuggets®",
    variants: [
      {
        category: "Chicken",
        subCategory: "McNuggets®",  
        price: 11.99,
        calories: 1650
      },
      {
        category: "Shareables",
        subCategory: "Shareables",
        price: 11.99,
        calories: 1650
      }
    ]
  }
];

module.exports = menuItems;