import React from "react";

const ProductCard = ({
  data: { title, thumbnail, brand, discountPercentage },
}) => {
  return (
    <div className="card-container">
      <div className="image">
        <img src={thumbnail} alt="" />
      </div>
      <div className="colors">{brand}</div>
      <div className="title">{title}</div>
      <div className="discount">
        Extra {discountPercentage}% off auto applied at checkout
      </div>
    </div>
  );
};

export default ProductCard;
