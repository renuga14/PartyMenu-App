import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { dishes } from "../../data/mockDishes"; 
import './index.css'

function IngredientPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dish = dishes.find((d) => d.id === parseInt(id));

  if (!dish) return <h2>Dish not found</h2>;

  return (
<div className="ingredient-page">
      <header className="ingredient-header">
        <button className="back-btn" onClick={() => navigate(-1)}>←</button>
        <h2>Ingredient List</h2>
      </header>

      <div className="dish-details">
        <div className="dish-info">
          <h3>{dish.name}</h3>
          <p className="dish-description">{dish.description}</p>

          <h4>Ingredients</h4>
          <ul className="ingredient-list">
            {dish.ingredients.map((ing, index) => (
              <li key={index}>
                {ing.name} - {ing.quantity}
              </li>
            ))}
          </ul>
        </div>

     
      </div>
    </div>
  );
}

export default IngredientPage;
