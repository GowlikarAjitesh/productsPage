import React from 'react';
import './ProductCard.css';

export default function ProductCard({ product, children }) {
  const {
    thumbnail,
    title,
    price,
    discountPercentage,
    rating,
    tags
  } = product;

  return (
    <div className="product-card">
      {/* IMAGE SECTION */}
      <div className="photo">
        <img src={thumbnail} alt={title} />

        {/* TAGS OVER IMAGE */}
        <div className="tags">
          {tags.slice(0, 2).map((tag, i) => (
            <span key={i} className="tag">{tag}</span>
          ))}
        </div>
      </div>

      {/* DETAILS */}
      <div className="product-details">
        <h3>{title}</h3>
        <p className="rating">Rating - {rating}</p>
        <p className="price">
          ₹{price} <span className="discount">({discountPercentage}% OFF)</span>
        </p>

        {children}
      </div>
    </div>
  );
}

export function Rating(){
    return (
        <div></div>
    );
}