import React from "react";

import "./index.css";

const categories = ["STARTER", "MAIN COURSE", "DESSERT", "SIDES"];

function Filters({ activeCategory, onCategoryChange, searchTerm, onSearchChange, vegOnly, onVegOnlyChange, categoryCounts = {} }) {
  return (
    <div className="filters">
      {/* Search Input */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search dishes..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}

          className="search-bar"
        />
        <img src="/search.png" alt="search" className="search img" />
      </div>



      {/* Category Tabs with count */}
      <div className="categories">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`category-btn ${cat === activeCategory ? "active" : ""}`}
            onClick={() => onCategoryChange(cat)}
          >
            {cat} ({categoryCounts[cat] || 0})
          </button>
        ))}
      </div>

      <div className="category-selections">
       <div className="category-counts">
        <p>
          Main Courses Selected      : ({categoryCounts["MAIN COURSE"] || 0})
        </p>
      </div>

      

      <div className="veg-nonveg-toggle">
  {/* Veg Toggle */}
  <label className="switch">
    <input
      type="checkbox"
      checked={vegOnly === true}
      onChange={() => onVegOnlyChange(true)}
    />
    <span className="slider veg"></span>
  </label>

  {/* Non-Veg Toggle */}
  <label className="switch">
    <input
      type="checkbox"
      checked={vegOnly === false}
      onChange={() => onVegOnlyChange(false)}
    />
    <span className="slider nonveg"></span>
  </label>
</div>

      </div>
     


    </div>
  );
}

export default Filters;
