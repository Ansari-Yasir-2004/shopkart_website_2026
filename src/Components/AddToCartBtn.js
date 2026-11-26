import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { authAxiosInstance } from "../axios";
import { refreshCart } from "../ReduxManager/action";

const AddToCartButton = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const isAuth = useSelector((state) => state.isAuth);
  const cartItems = useSelector((state) => state.cartItems) || [];

  const cartItem = cartItems.find((item) => item.product_id === product.id);

  const quantity = isAuth ? cartItem?.quantity || 0 : 0;

  const handleAddToCart = async () => {
    if (!isAuth) {
      await Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "Please login to add items to cart",
        showCancelButton: true,
        confirmButtonText: "Login",
      }).then((result) => {
        if (result.isConfirmed) {
          navigate("/login");
        }
      });
      return;
    }

    if (product?.out_of_stock) {
      Swal.fire({
        icon: "warning",
        title: "Out of Stock",
        text: "This product is currently unavailable",
      });
      return;
    }

    try {
      setLoading(true);

      const res = await authAxiosInstance.post("/addToCart", {
        product_id: product.id,
        quantity: 1,
      });

      if (res?.data?.status === 1) {
        dispatch(refreshCart(Date.now()));

        Swal.fire({
          icon: "success",
          title: res?.data?.message,
          timer: 1200,
          showConfirmButton: false,
        });
      } else {
        Swal.fire("Error", res?.data?.message, "error");
      }
    } catch (error) {
      Swal.fire("Error", "Something went wrong", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      className="btn w-100 mt-2 d-flex justify-content-center align-items-center gap-2"
      onClick={handleAddToCart}
      disabled={loading || product?.out_of_stock}
      style={{
        background: product?.out_of_stock
          ? "#6c757d"
          : quantity > 0
            ? "#198754"
            : "#176a65",
        color: "white",
      }}
    >
      {loading ? (
        <>
          <span className="spinner-border spinner-border-sm"></span>
          Processing...
        </>
      ) : product?.out_of_stock ? (
        "Out of Stock"
      ) : !isAuth ? (
        "Add to Cart"
      ) : quantity > 0 ? (
        <>
          In Cart • Qty: {quantity}
          <span className="fw-light ms-1">(Add More)</span>
        </>
      ) : (
        "Add to Cart"
      )}
    </button>
  );
};

export default AddToCartButton;
