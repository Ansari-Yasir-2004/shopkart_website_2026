// import React from 'react'
// import { Offcanvas } from 'react-bootstrap'
// import { useSelector, useDispatch } from 'react-redux'
// import { BsTrashFill } from "react-icons/bs";
// import Swal from "sweetalert2";
// import { useNavigate } from 'react-router-dom';
// import { authAxiosInstance } from '../axios';
// import DefaultImage from '../assets/images/png/no_image_available.png'
// import { refreshCart } from '../ReduxManager/action';

// const Cart = ({ showCart, setShowCart }) => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const isAuth = useSelector((state) => state.isAuth);
//   const cartItems = useSelector((state) => state.cartItems);
//   const cartTotal = useSelector((state) => state.cartTotal);

//   const handleDelete = (product_id) => {
//     Swal.fire({
//       title: "Delete item?",
//       text: "Are you sure you want to remove this?",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#176a65",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, remove",
//     }).then(async (result) => {
//       if (result.isConfirmed) {
//         try {
//           const res = await authAxiosInstance.delete(`/removeItemFromCart/${product_id}`);
//           console.log("removeItem res =>", res);

//           if (res?.data?.status === 1) {
//             dispatch(refreshCart(Date.now()));

//             Swal.fire({
//               icon: "success",
//               title: "Removed!",
//               text: res?.data?.message,
//               timer: 1200,
//               showConfirmButton: false,
//             });
//           } else {
//             Swal.fire({
//               icon: "error",
//               title: "Failed!",
//               text: res?.data?.message,
//               timer: 1200,
//               showConfirmButton: false,
//             });
//           }
//         } catch (error) {
//           Swal.fire({
//             icon: "error",
//             title: "Failed!",
//             text: error?.response?.message || error?.response?.message || "Somenthing went wrong",
//             timer: 1200,
//             showConfirmButton: false,
//           });
//         }
//       }
//     });
//   };

//   return (
//     <Offcanvas show={showCart} onHide={() => setShowCart(false)} placement="end">
//       <Offcanvas.Header closeButton className='border-bottom'>
//         <Offcanvas.Title>My Cart</Offcanvas.Title>
//       </Offcanvas.Header>

//       <Offcanvas.Body>
//         {!isAuth ? (
//           <div className="d-flex flex-column justify-content-center align-items-center text-center h-100">
//             <i className="pi pi-shopping-cart fs-1 mb-3 text-muted"></i>

//             <h5 className="mb-2">Your cart is waiting</h5>
//             <p className="text-muted small mb-3">
//               Login to view and manage your cart items
//             </p>

//             <button
//               className="btn btn-success px-4"
//               onClick={() => {
//                 setShowCart(false);
//                 navigate("/login");
//               }}
//             >
//               Login to Continue
//             </button>
//           </div>
//         ) : !cartItems || cartItems.length === 0 ? (
//           <p className="text-center mt-3">Cart is empty</p>
//         ) : (
//           <>
//             {cartItems.map((item) => (
//               <div
//                 key={item.cart_item_id}
//                 className="cart-item shadow-sm p-3 mb-3 bg-white rounded position-relative"
//               >
//                 {/* REMOVE */}
//                 <button
//                   className="position-absolute top-0 end-0 translate-middle-x delete-btn"
//                   onClick={() => handleDelete(item.product_id)}
//                 >
//                   <BsTrashFill />
//                 </button>

//                 <div className="d-flex align-items-center gap-4">

//                   {/* IMAGE */}
//                   <div className="cart-image">
//                     <img
//                       src={DefaultImage}
//                       alt={item.name}
//                       className="cart-img"
//                     />
//                   </div>

//                   {/* INFO */}
//                   <div className="flex-grow-1">
//                     <h6 className="mb-1 fw-semibold">{item.name}</h6>

//                     <p className="mb-1 text-muted">
//                       ₹{item.price} × {item.quantity}
//                     </p>

//                     <p className="fw-semibold text-success">
//                       ₹{item.total}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             ))}

//             {/* TOTAL */}
//             <div className="mt-4 border-top pt-3">
//               <h5>Total: ₹{cartTotal}</h5>

//               <button className="btn btn-success w-100 mt-2">
//                 Checkout
//               </button>
//             </div>
//           </>
//         )}
//       </Offcanvas.Body>
//     </Offcanvas>
//   )
// }

// export default Cart;

import React, { useState } from "react";
import { Offcanvas, Spinner } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { BsTrashFill } from "react-icons/bs";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { authAxiosInstance } from "../axios";
import DefaultImage from "../assets/images/png/no_image_available.png";
import { refreshCart } from "../ReduxManager/action";
import "../assets/styles/cart.css";

const Cart = ({ showCart, setShowCart }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const isAuth = useSelector((state) => state.isAuth);
  const cartItems = useSelector((state) => state.cartItems);
  const cartTotal = useSelector((state) => state.cartTotal);
  const user_address_id = useSelector(
    (state) => state.currentUser?.user_address_id,
  );

  const [loadingId, setLoadingId] = useState(null);
  const [clearLoading, setClearLoading] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  // 🔥 UPDATE QTY
  const handleUpdateQty = async (product_id, quantity) => {
    try {
      setLoadingId(product_id);

      const res = await authAxiosInstance.put("/updateCart", {
        product_id,
        quantity,
      });

      if (res?.data?.status === 1) {
        dispatch(refreshCart(Date.now()));
      } else {
        Swal.fire("Error", res?.data?.message, "error");
      }
    } catch (error) {
      Swal.fire(
        "Error",
        error?.response?.data?.message || "Something went wrong",
        "error",
      );
    } finally {
      setLoadingId(null);
    }
  };

  // 🔥 DELETE
  const handleDelete = (product_id) => {
    Swal.fire({
      title: "Remove item?",
      text: "This will remove item from cart",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#176a65",
      cancelButtonColor: "#d33",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setLoadingId(product_id);

          const res = await authAxiosInstance.delete(
            `/removeItemFromCart/${product_id}`,
          );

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
          Swal.fire(
            "Error",
            error?.response?.data?.message || "Something went wrong",
            "error",
          );
        } finally {
          setLoadingId(null);
        }
      }
    });
  };

  // 🔥 CLEAR CART
  const handleClearCart = () => {
    Swal.fire({
      icon: "warning",
      title: "Clear cart?",
      text: "This will remove all item from cart",
      showCancelButton: true,
      confirmButtonText: "Clear",
      confirmButtonColor: "#176a65",
      cancelButtonColor: "#d33",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setClearLoading(true);

          const res = await authAxiosInstance.delete("/clearCart");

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
          Swal.fire(
            "Error",
            error?.response?.data?.message || "Something went wrong",
            "error",
          );
        } finally {
          setClearLoading(false);
        }
      }
    });
  };

  const handleCheckout = async () => {
    // const addressId = Number(user_address_id);
    try {
      if (!cartItems || cartItems.length === 0) {
        Swal.fire("Cart Empty", "Add items to cart first", "warning");
        return;
      }

      if (!user_address_id) {
        return Swal.fire("Address Missing", "Please select address", "warning");
      }

      setCheckoutLoading(true);

      const res = await authAxiosInstance.post("/createOrderFromCart", {
        user_address_id: parseInt(user_address_id),
      });

      if (res?.data.status === 1) {
        dispatch(refreshCart(Date.now()));
        
        Swal.fire({
          icon: "success",
          title: res?.data?.message,
          timer: 1200,
          showConfirmButton: false,
        });
      }
    } catch (error) {
      Swal.fire(
        "Error",
        error?.response?.data?.message || "Something went wrong",
        "error",
      );
    } finally {
      setCheckoutLoading(false);
    }
  };

  return (
    <Offcanvas
      show={showCart}
      onHide={() => setShowCart(false)}
      placement="end"
    >
      <Offcanvas.Header closeButton className="border-bottom">
        <Offcanvas.Title>My Cart</Offcanvas.Title>
      </Offcanvas.Header>

      <Offcanvas.Body className="d-flex flex-column">
        {/* NOT LOGGED */}
        {!isAuth ? (
          <div className="d-flex flex-column justify-content-center align-items-center text-center h-100">
            <i className="pi pi-shopping-cart fs-1 mb-3 text-muted"></i>
            <h5>Your cart is waiting</h5>

            <button
              className="btn btn-success mt-3"
              onClick={() => {
                setShowCart(false);
                navigate("/login");
              }}
            >
              Login to Continue
            </button>
          </div>
        ) : !cartItems || cartItems.length === 0 ? (
          <p className="text-center mt-3">Cart is empty</p>
        ) : (
          <>
            {/* ITEMS */}
            <div className="flex-grow-1 overflow-auto">
              {cartItems.map((item) => (
                <div
                  key={item.cart_item_id}
                  className="shadow-sm p-3 mb-3 bg-white rounded"
                >
                  <div className="d-flex gap-3 overflow-hidden">
                    {/* IMAGE */}
                    <img src={DefaultImage} className="cart-img" alt="" />

                    {/* INFO */}
                    <div className="flex-grow-1 text-truncate">
                      <h6 className="fw-semibold text-truncate mb-1">
                        {item.name}
                      </h6>

                      <p className="text-muted mb-1">₹{item.price}</p>

                      {/* QTY */}
                      <div className="d-flex align-items-center gap-2 mt-2">
                        <button
                          className="btn btn-sm btn-outline-secondary"
                          disabled={
                            loadingId === item.product_id || item.quantity <= 1
                          }
                          onClick={() =>
                            handleUpdateQty(item.product_id, item.quantity - 1)
                          }
                        >
                          -
                        </button>

                        {loadingId === item.product_id ? (
                          <Spinner size="sm" />
                        ) : (
                          <span>{item.quantity}</span>
                        )}

                        <button
                          className="btn btn-sm btn-outline-secondary"
                          disabled={loadingId === item.product_id}
                          onClick={() =>
                            handleUpdateQty(item.product_id, item.quantity + 1)
                          }
                        >
                          +
                        </button>

                        {/* DELETE */}
                        <button
                          className="btn btn-sm text-danger ms-auto"
                          onClick={() => handleDelete(item.product_id)}
                        >
                          <BsTrashFill />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* FOOTER 🔥 */}
            <div className="border-top pt-3 mt-2">
              <div className="d-flex justify-content-between mb-2">
                <h6>Total</h6>
                <h6>₹{cartTotal}</h6>
              </div>

              <button
                className="btn btn-success w-100 mb-2"
                onClick={handleCheckout}
                disabled={checkoutLoading || cartItems.length === 0}
              >
                {checkoutLoading ? "Placing Order..." : "Checkout"}
              </button>

              <button
                className="btn btn-outline-danger w-100"
                onClick={handleClearCart}
                disabled={clearLoading}
              >
                {clearLoading ? "Clearing..." : "Clear Cart"}
              </button>
            </div>
          </>
        )}
      </Offcanvas.Body>
    </Offcanvas>
  );
};

export default Cart;
