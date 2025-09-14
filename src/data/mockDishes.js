// src/data/mockDishes.js

export const dishes = [
  // 🥗 Starter - Veg
  {
    "id": 1,
    "name": "Paneer Tikka",
    "description": "Marinated paneer cubes grilled to perfection.",
    "image": "https://www.indianveggiedelight.com/wp-content/uploads/2021/08/air-fryer-paneer-tikka-featured.jpg",
    "mealType": "STARTER",
    "type": "VEG",
  "category": "STARTER",  
    "isVeg": true,  
    "ingredients": [
      { "name": "Paneer", "quantity": "200g" },
      { "name": "Curd", "quantity": "1/2 cup" },
      { "name": "Spices", "quantity": "2 tsp" }
    ]
  },

  // 🥩 Starter - Non-Veg
  {
    "id": 2,
    "name": "Chicken Tandoori",
    "description": "Smoky roasted chicken marinated in Indian spices.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSren__m-Fuw3bYJHuqAm9GUz0l9nsce-Pb1e8lgUt6VhgiV6ZSPon6ZnAuVGtJ-NufRwY&usqp=CAU",
    "mealType": "STARTER",
    "category": "STARTER", 
    "type": "NON-VEG",
    "ingredients": [
      { "name": "Chicken", "quantity": "500g" },
      { "name": "Yogurt", "quantity": "1 cup" },
      { "name": "Tandoori Masala", "quantity": "2 tbsp" }
    ]
  },

  {
  "id": 3,
  "name": "Mutton Seekh Kebab",
  "description": "Minced mutton skewers seasoned with herbs and spices, grilled to perfection.",
  "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU8P0aS8h3-1Yzxu2rBIT5PR2S4b29dPT__aneHtg5ENrio4L19VRdDeyT3IrUU8orOJA&usqp=CAU",
  "mealType": "STARTER",
  "category": "STARTER",
  "type": "NON-VEG",
  "ingredients": [
    { "name": "Mutton Mince", "quantity": "500g" },
    { "name": "Onion", "quantity": "1 finely chopped" },
    { "name": "Ginger-Garlic Paste", "quantity": "1 tbsp" },
    { "name": "Green Chilies", "quantity": "2 chopped" },
    { "name": "Garam Masala", "quantity": "1 tsp" },
    { "name": "Salt", "quantity": "to taste" },
    { "name": "Oil/Butter", "quantity": "for brushing" }
  ]
}
,

  // 🍛 Main Course - Veg
  {
    "id": 4,
    "name": "Kadhai Paneer",
    "description": "Paneer cubes in spicy onion gravy with capsicum.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1P1Oiosg1J2B2qAww5J7pfeiTogscIg4RfnUNbco-dvUQm6c_yWHAf2T-cw_l1rfY3bg&usqp=CAU",
    "mealType": "MAIN COURSE",
    "category": "MAIN COURSE", 
    "type": "VEG",
     "isVeg": true,
    "ingredients": [
      { "name": "Paneer", "quantity": "200g" },
      { "name": "Onion", "quantity": "2 large" },
      { "name": "Capsicum", "quantity": "1 large" },
      { "name": "Tomato Puree", "quantity": "1 cup" }
    ]
  },

  // 🍗 Main Course - Non-Veg
  {
    "id": 5,
    "name": "Butter Chicken",
    "description": "Creamy tomato-based curry with tender chicken pieces.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRei6dLtA1DDzbdRHOjHJGqyFafcjr0YGtXlsohCob2GQyk0HRhYH8RXWJMcZ0hweJ7Zxo&usqp=CAU",
    "mealType": "MAIN COURSE",
      "category": "MAIN COURSE", 
    "type": "NON-VEG",
    "ingredients": [
      { "name": "Chicken", "quantity": "400g" },
      { "name": "Butter", "quantity": "50g" },
      { "name": "Tomato Gravy", "quantity": "1 cup" },
      { "name": "Cream", "quantity": "1/4 cup" }
    ]
  },

  // 🍰 Dessert
  {
    "id": 6,
    "name": "Gulab Jamun",
    "description": "Soft fried dough balls soaked in sugar syrup.",
    "image": "https://i0.wp.com/www.chitrasfoodbook.com/wp-content/uploads/2016/10/gulab-jamun-using-mix.jpg?w=1200&ssl=1",
    "mealType": "DESSERT",
      "category": "DESSERT", 
    "type": "VEG",
     "isVeg": true,
    "ingredients": [
      { "name": "Khoya", "quantity": "200g" },
      { "name": "Sugar Syrup", "quantity": "1 cup" },
      { "name": "Cardamom", "quantity": "2 pods" }
    ]
  },

  // 🍟 Sides
  {
    "id": 7,
    "name": "French Fries",
    "description": "Crispy golden potato fries with salt and pepper.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRV7TUTN0_H7VEgcTB6e74A_7yPGhOvbSx0LlW9IrvKqvOogKvHzJacAxMUrcoRgBblz6U&usqp=CAU",
    "mealType": "SIDES",
      "category": "SIDES", 
    "type": "VEG",
     "isVeg": true,
    "ingredients": [
      { "name": "Potato", "quantity": "3 large" },
      { "name": "Oil", "quantity": "500ml" },
      { "name": "Salt", "quantity": "1 tsp" }
    ]
  },

  {
    "id": 8,
    "name": "Egg Pudding",
    "description": "Smooth and creamy custard made with eggs, milk, and sugar.",
    "image": "https://assets-global.website-files.com/5fe870209b4f367ca43b8b48/607da89b04fd641b43436c4b_eggpudding.jpeg",
    "mealType": "DESSERT",
    "category": "DESSERT", 
    "type": "NON-VEG",
    "ingredients": [
      { "name": "Eggs", "quantity": "4" },
      { "name": "Milk", "quantity": "2 cups" },
      { "name": "Sugar", "quantity": "1/2 cup" },
      { "name": "Vanilla Extract", "quantity": "1 tsp" }
    ]
  },

  {
    "id": 9,
    "name": "Mixed Vegetable Curry",
    "description": "A medley of vegetables cooked in flavorful spices.",
    "image": "https://tse3.mm.bing.net/th/id/OIP.wFZrjOJqhRGcuduv9yIb1AHaHa?pid=Api&P=0&w=300&h=300",
    "mealType": "MAIN COURSE",
    "category": "MAIN COURSE",
     "isVeg": true,
    "type": "VEG",
    "ingredients": [
      { "name": "Carrot", "quantity": "1 cup chopped" },
      { "name": "Beans", "quantity": "1 cup chopped" },
      { "name": "Potato", "quantity": "1 cup chopped" },
      { "name": "Onion", "quantity": "1 chopped" },
      { "name": "Spices", "quantity": "as needed" }
    ]
  },

   {
    "id": 10,
    "name": "Papad",
    "description": "Crispy thin lentil wafers, perfect as a starter or accompaniment.",
    "image": "https://thumbs.dreamstime.com/z/sindhi-papad-sindhi-papad-made-spices-black-pepper-urad-dal-snack-synonymous-sindhi-cuisine-can-be-roasted-219474706.jpg",
    "mealType": "SIDES",
    "category": "SIDES",
     "isVeg": true,
    "type": "VEG",
    "ingredients": [
      { "name": "Papad", "quantity": "1-2 pieces" }
    ]
  },
  {
    "id": 11,
    "name": "Raita",
    "description": "Cooling yogurt dip with cucumber and spices.",
    "image": "https://www.indianveggiedelight.com/wp-content/uploads/2017/06/cucumber-raita-recipe-featured.jpg",
    "mealType": "SIDES",
    "category": "SIDES",
     "isVeg": true,
    "type": "VEG",
    "ingredients": [
      { "name": "Yogurt", "quantity": "1 cup" },
      { "name": "Cucumber", "quantity": "1/2 grated" },
      { "name": "Spices", "quantity": "as needed" }
    ]
  },
   {
    "id": 12,
    "name": "Rasgulla",
    "description": "Soft spongy balls made of chenna soaked in sugar syrup.",
    "image": "https://yourfoodfantasy.com/wp-content/webpc-passthru.php?src=https://yourfoodfantasy.com/wp-content/uploads/2015/10/Rasgulla-Recipe-YourFoodFantasy.com_-2048x1375.jpg&nocache=1",
    "mealType": "DESSERT",
    "category": "DESSERT",
     "isVeg": true,
    "type": "VEG",
    "ingredients": [
      { "name": "Chenna", "quantity": "250g" },
      { "name": "Sugar Syrup", "quantity": "1 cup" },
      { "name": "Cardamom Powder", "quantity": "1/2 tsp" }
    ]
  }
];
