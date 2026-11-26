import React from "react";
import { Link } from "react-router-dom";
import DefaultImage from '../assets/images/png/no_image_available.png'

const ProductCard = ({ product }) => {

  const handleWhatsAppClick = (product) => {
    const phoneNumber = "919067864617";

    const message = `Hello, I am interested in this product: Name: ${product.name} Price: ₹${product.price} Please share more details.`;

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  return (
    <div className="product-card">
      <h5 className="product-title">{product?.name}</h5>

      <p className="product-price">₹{product?.discount_price}</p>

      <div className="product-image">
        <img
          src={`${process.env.REACT_APP_SERVER_URL}getProductImageById/${product.image_id}`}
          alt={product?.name}
          onError={(e) => (e.target.src = DefaultImage)}
        />
      </div>

      <Link to={`/product/${product?.id}/${product?.slug}`}>
        <button className="view-btn">View Details</button>
      </Link>

      <button className="whatsapp-btn" style={{ cursor: "pointer" }} onClick={() => handleWhatsAppClick(product)}>
        <i className="pi pi-whatsapp"></i>
        Enquire on WhatsApp
      </button>
    </div>
  );
};

export default ProductCard;
