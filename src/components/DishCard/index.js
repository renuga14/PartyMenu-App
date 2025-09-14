import React, { useState } from "react";
import "./index.css";
import "./DishModal.css"; // popup css

function DishCard({ dish, isSelected, onAddDish, onRemoveDish, onViewIngredients }) {
    const [showPopup, setShowPopup] = useState(false);

  const handleOpenPopup = () => setShowPopup(true);
  const handleClosePopup = () => setShowPopup(false);
  return (
    <div className="dish-card" >
     <div className="dish-container" >

        <div onClick={handleOpenPopup}>
          <div className="name-type-container">
            <h3>{dish.name}</h3>
            <p className="dish-type">{dish.isVeg ? <img src="./veg.png" alt="veg" /> : <img src="./nonveg.png" alt="nonveg" />}</p>
          </div>

          <p>{dish.description}</p>
      
          <button className="link-button" onClick={() => onViewIngredients(dish)}>Ingredients</button>
 
        </div>

        <div className="img-add-container">
          <img src={dish.image} alt={dish.name} className="dish-image" />

          {isSelected ? (
            <button className="btn remove-btn" onClick={() => onRemoveDish(dish.id)}>
              Remove
            </button>
          ) : (
            <button className="btn add-btn" onClick={() => onAddDish(dish.id)}>
              Add
            </button>
          )}
        </div>
      </div>



  {showPopup && (
  <div className="bottom-sheet-overlay" onClick={handleClosePopup}>
    <div className="bottom-sheet small" onClick={(e) => e.stopPropagation()}>
      <div className="sheet-header">
        <button className="close-btn" onClick={handleClosePopup}>✖</button>
      </div>

      <img src={dish.image} alt={dish.name} className="sheet-image" />

      <div className="sheet-content">
        <h3>{dish.name}</h3>
        <p className="sheet-desc">{dish.description}</p>

        <div className="sheet-footer">
          {isSelected ? (
            <button className="btn remove-btn" onClick={() => onRemoveDish(dish.id)}>
              Remove
            </button>
          ) : (
            <button className="btn add-btn" onClick={() => onAddDish(dish.id)}>
              Add
            </button>
          )}
        </div>
      </div>

         <button className="link-button" onClick={() => onViewIngredients(dish)}>Ingredients</button>
 
    </div>
  </div>
)}


    </div>
  );
}

export default DishCard;
