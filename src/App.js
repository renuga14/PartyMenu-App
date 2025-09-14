import React, { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { dishes } from "./data/mockDishes";
import Filters from "./components/Filters";
import DishList from "./components/DishList";
import IngredientPage from "./components/IngredientPage"; // 👈 new page

import "./App.css";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("MAIN COURSE");
  const [searchTerm, setSearchTerm] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [categoryCounts, setCategoryCounts] = useState({});
  const navigate = useNavigate();  
  
  // ✅ Add Dish
  const handleAddDish = (dishId) => {
    if (!selectedDishes.includes(dishId)) {
      setSelectedDishes([...selectedDishes, dishId]);
      const dish = dishes.find((d) => d.id === dishId);
      const category = dish.category;
      setCategoryCounts((prev) => ({
        ...prev,
        [category]: (prev[category] || 0) + 1,
      }));
    }
  };

  // ✅ Remove Dish
  const handleRemoveDish = (dishId) => {
    setSelectedDishes(selectedDishes.filter((id) => id !== dishId));
    const dish = dishes.find((d) => d.id === dishId);
    const category = dish.category;
    setCategoryCounts((prev) => ({
      ...prev,
      [category]: Math.max((prev[category] || 1) - 1, 0),
    }));
  };

  // ✅ Open ingredients page
  const handleViewIngredients = (dish) => {
    navigate(`/ingredients/${dish.id}`); 
  };

  // ✅ Filter Logic
  const filteredDishes = dishes.filter((dish) => {
    const matchesCategory = dish.mealType === selectedCategory;
    const matchesSearch = dish.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesVeg = vegOnly ? dish.type === "VEG" : true;
    return matchesCategory && matchesSearch && matchesVeg;
  });

  return (
    <div className="app-container">
      <h1 className="heading">Party Menu App</h1>

      <Routes>
        {/* Main Page */}
        <Route
          path="/"
          element={
            <>
              <Filters
                activeCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                vegOnly={vegOnly}
                onVegOnlyChange={setVegOnly}
                categoryCounts={categoryCounts}
              />

              <DishList
                dishes={filteredDishes}
                onAddDish={handleAddDish}
                onRemoveDish={handleRemoveDish}
                selectedDishes={selectedDishes}
                onViewIngredients={handleViewIngredients}
              />

              <div className="counts">
                <h3>Total Dishes Selected: {selectedDishes.length}</h3>
              </div>
            </>
          }
        />

        {/* Ingredients Page */}
        <Route path="/ingredients/:id" element={<IngredientPage />} />
      </Routes>
    </div>
  );
}

export default App;
