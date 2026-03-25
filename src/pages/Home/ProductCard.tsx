import React from "react";

interface Props {
  name: string;
  price: number;
  onClick: () => void;
}

const ProductCard: React.FC<Props> = ({ name, price, onClick }) => {
  return (
    <div className="product-card" onClick={onClick}>
      <h4>{name}</h4>
      <p>₹{price}</p>
    </div>
  );
};

export default ProductCard;