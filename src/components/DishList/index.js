import React from "react";
import DishCard from "../DishCard";
import "./index.css";

function DishList({ dishes, selectedDishes, onAddDish, onRemoveDish, onViewIngredients }) {
  if (dishes.length === 0) return <p>No dishes found.</p>;

  return (
    <div className="dish-list">
      {dishes.map(dish => (
        <DishCard
          key={dish.id}
          dish={dish}
          isSelected={selectedDishes.includes(dish.id)}
          onAddDish={onAddDish}
          onRemoveDish={onRemoveDish}
          onViewIngredients={onViewIngredients}
        />
      ))}
    </div>
  );
}

export default DishList;
